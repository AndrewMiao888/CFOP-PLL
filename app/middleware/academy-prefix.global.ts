export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.server || !from.path.startsWith('/cubeacademy')) return
  if (to.path.startsWith('/cubeacademy')) return

  const path = to.path === '/' ? '/cubeacademy/' : `/cubeacademy${to.path}`
  return navigateTo({ path, query: to.query, hash: to.hash }, { replace: true })
})
