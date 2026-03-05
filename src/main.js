import * as THREE from "three"
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { CSS2DRenderer, CSS2DObject } from "three/examples/jsm/renderers/CSS2DRenderer.js"

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0, 0, 0.1)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(window.devicePixelRatio)
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.domElement.style.position = "absolute"
renderer.domElement.style.top = "0"
renderer.domElement.style.left = "0"
renderer.domElement.style.zIndex = "1"
document.body.appendChild(renderer.domElement)

const labelRenderer = new CSS2DRenderer()
labelRenderer.setSize(window.innerWidth, window.innerHeight)
labelRenderer.domElement.style.position = "absolute"
labelRenderer.domElement.style.top = "0"
labelRenderer.domElement.style.left = "0"
labelRenderer.domElement.style.pointerEvents = "none"
labelRenderer.domElement.style.zIndex = "2"
document.body.appendChild(labelRenderer.domElement)

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableZoom = false
controls.enablePan = false
controls.enableDamping = true
controls.rotateSpeed = 0.4

new RGBELoader().load("/assets/studio.hdr", (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping
  scene.background = texture
})

const raycaster = new THREE.Raycaster()
const mouse = new THREE.Vector2()
const hotspots = []

function createHotspot({ points, position, rotation, modalId, labelText }) {
  const shape = new THREE.Shape()
  shape.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1])
  shape.lineTo(points[0][0], points[0][1])

  const geometry = new THREE.ShapeGeometry(shape)
  const material = new THREE.MeshBasicMaterial({
    color: 0x00ffcc,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide
  })

  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(position.x, position.y, position.z)
  mesh.rotation.set(rotation.x, rotation.y, rotation.z)
  mesh.userData.modalId = modalId

  const div = document.createElement("div")
  div.textContent = labelText
  div.style.color = "white"
  div.style.background = "rgba(0,0,0,0.7)"
  div.style.padding = "6px 10px"
  div.style.borderRadius = "6px"
  div.style.fontSize = "13px"
  div.style.transform = "translate(-50%,-50%)"

  const label = new CSS2DObject(div)
  label.position.set(0, 0, 0)
  mesh.add(label)

  scene.add(mesh)
  hotspots.push(mesh)
}

// Hotspot 1 (el que ya tenías)
createHotspot({
  points: [
    [-4, -2], [-4, 2.6], [6.2, 14], [13, 11], [11.5, -3], [5.5, -3.4]
  ],
  position: { x: 11.5, y: 1.7, z: -5.6 },
  rotation: { x: -0.05, y: -0.82, z: 0 },
  modalId: "modal",
  labelText: "Edificio 1"
})

// Hotspot 2 (ejemplo para tu tercera imagen: ajusta puntos/posición fino)
createHotspot({
  points: [
    [-4, 21.2], [7.2, 24.4], [18.2, 12.1], [18.2, -1.9], [8.0, -2.8], [-4.2, -2.3]
  ],
  position: { x: 8, y: 1.4, z: 45 },
  rotation: { x: -0.04, y: 2.96, z: 0 },
  modalId: "modal",
  labelText: "Edificio 2"
})

function setMouse(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
}

function openModal(id) {
  const modal = document.getElementById(id)
  if (modal) modal.style.display = "flex"
}

window.addEventListener("mousemove", setMouse)

window.addEventListener("click", (event) => {
  setMouse(event)
  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(hotspots)
  if (intersects.length > 0) openModal(intersects[0].object.userData.modalId)
})

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.hasAttribute("data-close")) {
      modal.style.display = "none"
    }
  })
})

function animate() {
  requestAnimationFrame(animate)

  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(hotspots)
  hotspots.forEach((h) => {
    h.material.color.set(0x00ffcc)
    h.material.opacity = 0.18
  })
  if (intersects.length > 0) {
    intersects[0].object.material.color.set(0xff4444)
    intersects[0].object.material.opacity = 0.35
  }

  controls.update()
  renderer.render(scene, camera)
  labelRenderer.render(scene, camera)
}
animate()

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
  labelRenderer.setSize(window.innerWidth, window.innerHeight)
})
