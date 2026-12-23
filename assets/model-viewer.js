/* ==========================================================================
   MD3 模型卡片 · GLB 查看器
   依赖：assets/vendor/three.min.js、GLTFLoader.js、OrbitControls.js
   约定：GLB 以 Z 轴向上；载入后转为 Y-up，并将模型包围盒中心置于原点。
   ========================================================================== */
(() => {
  "use strict";

  const instances = new Set();
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const gcd = (a, b) => {
    while (b) {
      const remainder = a % b;
      a = b;
      b = remainder;
    }
    return a;
  };

  function inlineModelData(src) {
    const map = window.ZYDESK_MODEL_DATA || {};
    const clean = String(src || "")
      .split(/[?#]/)[0]
      .replace(/\\/g, "/")
      .replace(/^\.\//, "")
      .replace(/^\/+/, "");
    return map[clean] || map[String(src || "")] || null;
  }

  function decodeBase64(base64) {
    const binary = window.atob(String(base64).replace(/\s+/g, ""));
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes.buffer;
  }

  function disposeObject(root) {
    if (!root) return;
    root.traverse((object) => {
      if (!object.isMesh) return;
      if (object.geometry) object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!material) return;
        ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "aoMap"].forEach(
          (key) => {
            if (material[key] && material[key].dispose) material[key].dispose();
          }
        );
        if (material.dispose) material.dispose();
      });
    });
  }

  class ModelViewer {
    constructor(root, labels) {
      this.root = root;
      this.labels = labels || {};
      this.canvas = root.querySelector("[data-model-canvas]");
      this.stage = root.querySelector("[data-model-stage]");
      this.titleEl = root.querySelector("[data-model-title]");
      this.metaEl = root.querySelector("[data-model-meta]");
      this.status = root.querySelector("[data-model-status]");
      this.statusText = root.querySelector("[data-model-status-text]");
      this.retryButton = root.querySelector("[data-model-retry]");
      this.range = root.querySelector("[data-model-range]");
      this.output = root.querySelector("[data-model-output]");
      this.progressWrap = root.querySelector("[data-model-progress]");
      this.progressTrack = root.querySelector("[data-model-track]");
      this.progressSegments = [];
      this.viewButtons = Array.from(root.querySelectorAll("[data-model-view]"));
      this.options = Array.from(root.querySelectorAll(".model-option"));
      this.picker = root.querySelector(".model-picker");
      this.menu = root.querySelector(".model-menu");

      this.renderer = null;
      this.scene = null;
      this.camera = null;
      this.controls = null;
      this.modelRoot = null;
      this.layers = [];
      this.layerCount = 0;
      this.radius = 1;
      this.baseDistance = 3.4;
      this.currentIndex = Math.max(
        0,
        this.options.findIndex((option) => option.getAttribute("aria-checked") === "true")
      );
      this.loadToken = 0;
      this.disposed = false;
      this.currentView = "iso";

      this.onDocumentPointerDown = (event) => {
        if (!this.menu || this.menu.hidden) return;
        const target = event.target;
        if (this.menu.contains(target) || (this.picker && this.picker.contains(target))) return;
        this.closeMenu();
      };

      this.bindEvents();
      if (!this.initGraphics()) return;
      if (this.options.length) this.loadOption(this.currentIndex);
    }

    label(key, fallback) {
      return this.labels[key] !== undefined ? this.labels[key] : fallback;
    }

    bindEvents() {
      if (this.retryButton) {
        this.retryButton.addEventListener("click", () => {
          if (this.options.length) this.loadOption(this.currentIndex, { reload: true });
        });
      }

      if (this.range) {
        this.range.addEventListener("input", () => {
          this.setVisibleLayers(Number(this.range.value));
        });
      }

      this.viewButtons.forEach((button) => {
        button.addEventListener("click", () => this.setView(button.dataset.modelView));
      });

      if (this.picker && this.menu) {
        this.picker.addEventListener("click", () => {
          if (this.menu.hidden) this.openMenu();
          else this.closeMenu({ restoreFocus: true });
        });

        this.menu.addEventListener("keydown", (event) => {
          const buttons = Array.from(this.menu.querySelectorAll(".model-option"));
          const current = buttons.indexOf(document.activeElement);
          let next = current;

          if (event.key === "ArrowDown") next = (current + 1) % buttons.length;
          else if (event.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = buttons.length - 1;
          else if (event.key === "Escape") {
            event.preventDefault();
            this.closeMenu({ restoreFocus: true });
            return;
          } else if (event.key === "Tab") {
            this.closeMenu();
            return;
          } else {
            return;
          }
          event.preventDefault();
          buttons[next].focus();
        });
      }

      this.options.forEach((option, index) => {
        option.addEventListener("click", () => {
          this.closeMenu({ restoreFocus: true });
          if (index === this.currentIndex && this.root.classList.contains("has-model")) return;
          this.selectOption(index);
        });
      });

      document.addEventListener("pointerdown", this.onDocumentPointerDown);
    }

    openMenu() {
      if (!this.menu || !this.picker) return;
      this.menu.hidden = false;
      this.picker.setAttribute("aria-expanded", "true");
      const checked =
        this.menu.querySelector('.model-option[aria-checked="true"]') ||
        this.menu.querySelector(".model-option");
      if (checked) checked.focus();
    }

    closeMenu(options = {}) {
      if (!this.menu || !this.picker) return;
      this.menu.hidden = true;
      this.picker.setAttribute("aria-expanded", "false");
      if (options.restoreFocus) this.picker.focus({ preventScroll: true });
    }

    initGraphics() {
      if (
        !window.THREE ||
        !THREE.WebGLRenderer ||
        !THREE.GLTFLoader ||
        !THREE.OrbitControls
      ) {
        this.showError(new Error("3D runtime unavailable"));
        return false;
      }

      try {
        this.renderer = new THREE.WebGLRenderer({
          canvas: this.canvas,
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.04;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        this.scene = new THREE.Scene();
        // 正交相机：保持尺寸比例，旋转只改变观察方向，不产生透视缩放。
        this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000);

        const hemisphere = new THREE.HemisphereLight(0xffffff, 0x998b82, 0.95);
        this.scene.add(hemisphere);

        const key = new THREE.DirectionalLight(0xffffff, 1.15);
        key.position.set(4, 7, 6);
        this.scene.add(key);

        const fill = new THREE.DirectionalLight(0xffe4d4, 0.45);
        fill.position.set(-5, 2.5, -4);
        this.scene.add(fill);

        const rim = new THREE.DirectionalLight(0xd8e2ff, 0.3);
        rim.position.set(1, 3, -6);
        this.scene.add(rim);

        this.controls = new THREE.OrbitControls(this.camera, this.canvas);
        this.controls.enablePan = false;
        this.controls.enableDamping = false;
        this.controls.enableZoom = true;
        this.controls.rotateSpeed = 0.75;
        this.controls.zoomSpeed = 0.8;
        this.controls.minPolarAngle = 0.001;
        this.controls.maxPolarAngle = Math.PI / 2;
        this.controls.addEventListener("change", () => this.render());

        if (window.ResizeObserver) {
          this.resizeObserver = new ResizeObserver(() => this.resize());
          this.resizeObserver.observe(this.stage);
        } else {
          this.onWindowResize = () => this.resize();
          window.addEventListener("resize", this.onWindowResize);
        }
        this.resize();
        return true;
      } catch (error) {
        this.showError(error);
        return false;
      }
    }

    resize() {
      this.updateProgressGeometry();
      if (!this.renderer || !this.camera || !this.stage) return;
      const width = Math.max(1, Math.round(this.stage.clientWidth));
      const height = Math.max(1, Math.round(this.stage.clientHeight));
      this.renderer.setSize(width, height, false);
      this.updateCameraFrustum(width, height);
      this.render();
    }

    updateCameraFrustum(width, height) {
      if (!this.camera || !this.camera.isOrthographicCamera) return;
      const aspect = width / height;
      const fit = Math.max(this.radius * 1.08, 0.01);
      const halfHeight = fit / Math.min(1, aspect);
      this.camera.left = -halfHeight * aspect;
      this.camera.right = halfHeight * aspect;
      this.camera.top = halfHeight;
      this.camera.bottom = -halfHeight;
      this.camera.updateProjectionMatrix();
    }

    updateProgressGeometry() {
      if (!this.progressWrap || !this.range) return;
      const length = Math.max(48, Math.round(this.progressWrap.clientHeight));
      this.range.style.width = `${length}px`;
    }

    render() {
      if (this.disposed || !this.renderer || !this.scene || !this.camera) return;
      this.renderer.render(this.scene, this.camera);
    }

    setBusy(busy) {
      this.root.classList.toggle("is-loading", busy);
      const ready = this.root.classList.contains("has-model") && this.layerCount > 1;
      this.viewButtons.forEach((button) => {
        button.disabled = busy || !this.root.classList.contains("has-model");
      });
      if (this.range) this.range.disabled = busy || !ready;
      if (this.controls) this.controls.enabled = !busy;
    }

    showStatus(text) {
      if (!this.status) return;
      this.status.hidden = false;
      if (this.statusText) this.statusText.textContent = text;
      if (this.retryButton) this.retryButton.hidden = true;
      this.root.classList.remove("has-error");
      this.root.classList.add("is-loading");
    }

    showError(error) {
      if (this.disposed) return;
      if (error) console.warn("模型加载失败：", error);
      this.setBusy(false);
      this.root.classList.remove("has-model", "is-loading");
      this.root.classList.add("has-error");
      if (this.status) {
        this.status.hidden = false;
        if (this.statusText) {
          this.statusText.textContent = this.label("error", "模型未能加载");
        }
        if (this.retryButton) this.retryButton.hidden = false;
      }
      if (this.metaEl) this.metaEl.textContent = "";
    }

    selectOption(index) {
      if (index < 0 || index >= this.options.length) return;
      this.currentIndex = index;
      this.options.forEach((option, optionIndex) => {
        option.setAttribute("aria-checked", String(optionIndex === index));
      });
      const option = this.options[index];
      if (this.titleEl) {
        this.titleEl.textContent =
          option.dataset.modelTitle || this.label("modelFallback", "三维模型");
      }
      this.loadOption(index);
    }

    loadOption(index, options = {}) {
      if (!this.renderer || !this.options[index]) return;
      const option = this.options[index];
      const token = ++this.loadToken;
      const src = option.dataset.modelSrc || "";
      const overrideLayers = Number(option.dataset.modelLayers) || 0;

      this.clearModel();
      this.setBusy(true);
      this.root.classList.remove("has-model", "has-error");
      if (this.metaEl) this.metaEl.textContent = "";
      this.showStatus(this.label("loading", "加载中…"));
      if (options.reload) this.currentView = "iso";

      const loader = new THREE.GLTFLoader();
      const onLoad = (gltf) => {
        if (this.disposed || token !== this.loadToken) {
          disposeObject(gltf.scene);
          return;
        }
        try {
          this.setupModel(gltf, overrideLayers);
        } catch (error) {
          disposeObject(gltf.scene);
          this.showError(error);
        }
      };
      const onError = (error) => {
        if (this.disposed || token !== this.loadToken) return;
        this.showError(error);
      };
      const fallbackData = inlineModelData(src);
      const parseFallback = () => {
        if (!fallbackData) {
          this.showError(new Error(`找不到内嵌模型：${src}`));
          return;
        }
        try {
          loader.parse(decodeBase64(fallbackData), "", onLoad, onError);
        } catch (error) {
          this.showError(error);
        }
      };

      if (location.protocol === "file:" && fallbackData) {
        parseFallback();
        return;
      }

      const requestUrl = encodeURI(src);
      loader.load(
        requestUrl,
        onLoad,
        undefined,
        (error) => {
          if (this.disposed || token !== this.loadToken) return;
          if (fallbackData) parseFallback();
          else this.showError(error);
        }
      );
    }

    setupModel(gltf, overrideLayers) {
      const model = gltf.scene;
      model.updateMatrixWorld(true);
      let box = new THREE.Box3().setFromObject(model);
      if (box.isEmpty()) throw new Error("模型没有可显示的几何体");

      // 源文件通常约定 Z 轴向上；Y 向尺寸更大时视为已经是 Y-up 的模型。
      const sourceSize = box.getSize(new THREE.Vector3());
      if (sourceSize.y <= sourceSize.z) {
        model.rotation.x = -Math.PI / 2;
        model.updateMatrixWorld(true);
        box = new THREE.Box3().setFromObject(model);
      }

      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      model.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const sphere = box.getBoundingSphere(new THREE.Sphere());

      const meshes = [];
      model.traverse((object) => {
        if (!object.isMesh) return;
        meshes.push(object);
        const meshMaterials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        meshMaterials.forEach((material) => {
          if (!material) return;
          // 源 GLB 未提供环境贴图；降低金属度、保留色彩，避免高金属度材质发黑。
          if ("metalness" in material) material.metalness = Math.min(material.metalness, 0.12);
          if ("roughness" in material) material.roughness = Math.max(material.roughness, 0.62);
        });
      });
      if (!meshes.length) throw new Error("模型没有可显示的网格");

      const collectMeshes = (node) => {
        const list = [];
        node.traverse((child) => {
          if (child.isMesh) list.push(child);
        });
        return list;
      };
      // 找到每一块独立骨牌的根节点：单链包装层向下拆开，遇到多分支时每个分支视为一块。
      // 单个模型（如按面拆分的 GLB）可以因此把多张面网格归为同一块骨牌。
      const pieceRoots = [];
      const walkPieces = (node) => {
        const branches = node.children.filter((child) => collectMeshes(child).length > 0);
        if (!branches.length) {
          if (node.isMesh) pieceRoots.push(node);
          return;
        }
        if (branches.length === 1) {
          walkPieces(branches[0]);
          return;
        }
        pieceRoots.push(...branches);
      };
      walkPieces(model);
      if (!pieceRoots.length) pieceRoots.push(...meshes);

      const pieces = pieceRoots
        .map((root) => ({
          meshes: collectMeshes(root),
          bounds: new THREE.Box3().setFromObject(root),
        }))
        .filter((piece) => piece.meshes.length > 0 && !piece.bounds.isEmpty());
      if (!pieces.length) throw new Error("模型没有可显示的骨牌");

      const pieceHeights = pieces.map(
        (piece) => piece.bounds.max.y - piece.bounds.min.y
      );

      let layerCount = overrideLayers;
      if (!layerCount) {
        // 以各块竖向尺寸的最大公约数推断层高；跨两层的竖放骨牌不会把层数算错。
        const scale = 1000;
        const units = pieceHeights
          .filter((height) => height > size.y * 0.0001)
          .map((height) => Math.max(1, Math.round(height * scale)));
        let unit = units.length ? units[0] : 0;
        for (let index = 1; index < units.length && unit > 1; index += 1) {
          unit = gcd(unit, units[index]);
        }
        const layerUnit = unit / scale;
        const candidate = layerUnit > 0 ? Math.round(size.y / layerUnit) : 0;
        const maxLayers = Math.min(24, pieces.length);
        const aligned =
          layerUnit > 0 &&
          Math.abs(size.y - candidate * layerUnit) <=
            Math.max(layerUnit * 0.05, size.y * 0.01);

        if (candidate >= 1 && candidate <= maxLayers && aligned) {
          layerCount = candidate;
        } else {
          const maxPieceHeight = Math.max(...pieceHeights, size.y * 0.001);
          layerCount = Math.round(size.y / maxPieceHeight);
        }
      }
      layerCount = clamp(layerCount, 1, Math.min(24, pieces.length));
      const layerHeight = size.y / layerCount;

      const layers = Array.from({ length: layerCount }, () => ({
        meshes: [],
      }));

      pieces.forEach((piece) => {
        // 跨多层的竖放骨牌归属于它开始的那一层（底面所在层）。
        const bottomOffset = piece.bounds.min.y - box.min.y;
        const layerIndex = clamp(
          Math.floor((bottomOffset + layerHeight * 0.02) / layerHeight),
          0,
          layerCount - 1
        );
        layers[layerIndex].meshes.push(...piece.meshes);
      });

      this.layers = layers;
      this.layerCount = layers.length;
      this.meshCount = pieces.length;
      this.modelRoot = model;
      this.scene.add(model);

      this.radius = Math.max(sphere.radius, 0.01);
      this.baseDistance = this.radius * 3.4;
      this.camera.near = Math.max(this.radius * 0.01, 0.005);
      this.camera.far = this.radius * 80;
      this.camera.zoom = 1;
      this.camera.updateProjectionMatrix();
      this.controls.target.set(0, 0, 0);
      this.controls.minDistance = this.radius * 1.25;
      this.controls.maxDistance = this.radius * 5.6;
      this.controls.minZoom = 0.7;
      this.controls.maxZoom = 5;

      if (this.metaEl) {
        this.metaEl.textContent = [
          this.label("layersMeta", "{count} 层").replace("{count}", String(this.layerCount)),
          this.label("piecesMeta", "{count} 块").replace("{count}", String(pieces.length)),
        ].join(" · ");
      }

      this.root.classList.remove("is-loading", "has-error");
      this.root.classList.add("has-model");
      this.setBusy(false);
      if (this.status) this.status.hidden = true;

      this.buildLayerProgress();
      this.setVisibleLayers(this.layerCount);
      this.resize();
      this.setView(this.currentView || "iso");
    }

    buildLayerProgress() {
      if (this.progressTrack) {
        this.progressTrack.replaceChildren();
        for (let index = 0; index < this.layerCount; index += 1) {
          const segment = document.createElement("span");
          segment.className = "model-progress-segment";
          this.progressTrack.appendChild(segment);
        }
      }
      this.progressSegments = Array.from(this.root.querySelectorAll(".model-progress-segment"));
      if (this.range) {
        this.range.min = "0";
        this.range.max = String(this.layerCount);
        this.range.value = String(this.layerCount);
      }
      this.updateProgressGeometry();
    }

    setVisibleLayers(value) {
      if (!this.layers.length) return;
      const visible = clamp(Math.round(value || 1), 1, this.layerCount);
      this.layers.forEach((layer, layerIndex) => {
        layer.meshes.forEach((mesh) => {
          mesh.visible = layerIndex < visible;
        });
      });
      this.progressSegments.forEach((segment, layerIndex) => {
        segment.classList.toggle("is-active", layerIndex < visible);
      });
      if (this.range) this.range.value = String(visible);
      if (this.output) {
        this.output.textContent = this.label("layerValue", "{count} / {total} 层")
          .replace("{count}", String(visible))
          .replace("{total}", String(this.layerCount));
      }
      if (this.range) {
        this.range.setAttribute(
          "aria-valuetext",
          this.label("layerValue", "{count} / {total} 层")
            .replace("{count}", String(visible))
            .replace("{total}", String(this.layerCount))
        );
      }
      this.render();
    }

    setView(name) {
      if (!this.camera || !this.controls || !this.root.classList.contains("has-model")) return;
      const directions = {
        iso: [1.2, 0.82, 1.36],
        front: [0, 0.06, 1],
        side: [1, 0.06, 0],
        top: [0, 1, 0.001],
      };
      const direction = directions[name] || directions.iso;
      const chosen = directions[name] ? name : "iso";
      this.currentView = chosen;
      this.camera.zoom = 1;
      this.camera.updateProjectionMatrix();
      const target = new THREE.Vector3(...direction).normalize().multiplyScalar(this.baseDistance);
      this.camera.position.copy(target);
      this.camera.lookAt(0, 0, 0);
      this.controls.update();
      this.viewButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.modelView === chosen));
      });
      this.render();
    }

    clearModel() {
      if (this.modelRoot) {
        this.scene.remove(this.modelRoot);
        disposeObject(this.modelRoot);
        this.modelRoot = null;
      }
      this.layers = [];
      this.layerCount = 0;
      this.meshCount = 0;
      this.progressSegments = [];
      if (this.progressTrack) this.progressTrack.replaceChildren();
      if (this.output) this.output.textContent = "";
      if (this.range) {
        this.range.min = "0";
        this.range.max = "1";
        this.range.value = "1";
        this.range.disabled = true;
      }
    }

    dispose() {
      if (this.disposed) return;
      this.disposed = true;
      this.loadToken += 1;
      document.removeEventListener("pointerdown", this.onDocumentPointerDown);
      if (this.resizeObserver) this.resizeObserver.disconnect();
      if (this.onWindowResize) window.removeEventListener("resize", this.onWindowResize);
      if (this.controls && this.controls.dispose) this.controls.dispose();
      this.clearModel();
      if (this.renderer) {
        this.renderer.dispose();
        if (this.renderer.forceContextLoss) this.renderer.forceContextLoss();
      }
      this.renderer = null;
      this.instances = null;
      instances.delete(this);
    }
  }

  function hydrate(container, labels) {
    if (!container) return;
    container.querySelectorAll("[data-model-viewer]").forEach((root) => {
      if (root.__zydeskModelViewer) return;
      try {
        const viewer = new ModelViewer(root, labels);
        root.__zydeskModelViewer = viewer;
        instances.add(viewer);
      } catch (error) {
        console.error("初始化模型查看器失败：", error);
      }
    });
  }

  function disposeAll() {
    Array.from(instances).forEach((viewer) => viewer.dispose());
    instances.clear();
  }

  window.ZydeskModelViewer = { hydrate, disposeAll };
})();
