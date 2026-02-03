import "./style.css"

const header = document.getElementById("header")
const footer = document.getElementById("footer")
const content = document.getElementById("content")

// ===== ROUTES =====
const routes = {
  "/": {
    page: () => import("./pages/home.html?raw"),
    js: () => import("./pages-js/home.js"),
    css: () => import("./pages-css/home.css")
  },
  "/404": {
    page: () => import("./pages/404.html?raw"),
    js: () => import("./pages-js/404.js"),
    css: () => import("./pages-css/404.css")
  },
  "/tst": {
    page: () => import("./pages/tst.html?raw"),
    js: () => import("./pages-js/tst.js"),
    css: () => import("./pages-css/tst.css")
  },
}

// ===== LAYOUT =====
async function loadLayout() {
  const headerHtml = await import("./layout/header.html?raw")
  const footerHtml = await import("./layout/footer.html?raw")

  header.innerHTML = headerHtml.default
  footer.innerHTML = footerHtml.default

  const headerJs = await import("./layout/header.js")
  headerJs.init?.()
}

// ===== PAGE LOADER =====
async function loadPage(path) {
  const route = routes[path]

  if (!route) {
    navigate("/404")
    return
  }

  const html = await route.page()
  content.innerHTML = html.default

  if (route.css) await route.css()

  if (route.js) {
    const module = await route.js()
    module.init?.()
  }
}

// ===== NAVIGATION =====
function navigate(path) {
  history.pushState(null, "", path)
  loadPage(path)
}

// ===== LINK HANDLER =====
document.addEventListener("click", e => {
  const link = e.target.closest("[data-link]")
  if (!link) return

  e.preventDefault()
  navigate(link.getAttribute("href"))
})

// ===== BACK / FORWARD =====
window.addEventListener("popstate", () => {
  loadPage(location.pathname)
})

// ===== INIT =====
await loadLayout()
loadPage(location.pathname)
