import { Hono } from 'hono'
import { HomeLayout } from '../components/layouts/HomeLayout'
import { AboutPage } from '../components/pages/AboutPage'
import { ContactPage } from '../components/pages/ContactPage'
import { HomePage } from '../components/pages/HomePage'

const siteRoute = new Hono<{ Bindings: Env }>()

siteRoute.get('/', (c) => {
  return c.render(
    <HomeLayout title="Home">
      <HomePage />
    </HomeLayout>
  )
})

siteRoute.get('/about', (c) => {
  return c.render(<AboutPage />)
})

siteRoute.get('/contact', (c) => {
  return c.render(<ContactPage />)
})

export default siteRoute
