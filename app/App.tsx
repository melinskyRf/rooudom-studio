import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Root'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import Customize from './pages/Customize'
import PersonalizarPicker from './pages/PersonalizarPicker'
import ComoFunciona from './pages/ComoFunciona'
import Cart from './pages/Cart'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'catalog', Component: Catalog },
      { path: 'produto/:id', Component: ProductDetail },
      { path: 'personalizar', Component: PersonalizarPicker },
      { path: 'personalizar/:id', Component: Customize },
      { path: 'como-funciona', Component: ComoFunciona },
      { path: 'cart', Component: Cart },
      { path: '*', Component: NotFound },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
