import type { Dish, Category } from '../types/restaurant'

export const dishes: Dish[] = [
  {
    id: 1,
    name: 'Hamburguesa Clásica',
    description: 'Carne angus 200g, lechuga, tomate, cebolla, queso cheddar y salsa especial',
    price: 14.99,
    category: 'hamburguesas',
    image: `${import.meta.env.BASE_URL}images/products/hamburguesa-clasica.webp`
  },
  {
    id: 2,
    name: 'Hamburguesa BBQ',
    description: 'Carne angus 200g, bacon crujiente, cebolla caramelizada, queso y salsa BBQ casera',
    price: 16.99,
    category: 'hamburguesas',
    image: `${import.meta.env.BASE_URL}images/products/hamburguesa-bbq.webp`
  },
  {
    id: 3,
    name: 'Hamburguesa Doble',
    description: 'Doble carne angus 200g, queso doble, bacon, huevo y vegetales frescos',
    price: 18.99,
    category: 'hamburguesas',
    image: `${import.meta.env.BASE_URL}images/products/hamburguesa-doble.webp`
  },
  {
    id: 4,
    name: 'Parrillada para Dos',
    description: 'Costilla, churrasco, chorizo, morcilla, pollo y acompañamientos',
    price: 45.99,
    category: 'parrilladas',
    image: `${import.meta.env.BASE_URL}images/products/parrillada-para-dos.webp`
  },
  {
    id: 5,
    name: 'Churrasco Argentino',
    description: 'Corte premium 300g con chimichurri casero y papas rústicas',
    price: 28.99,
    category: 'parrilladas',
    image: `${import.meta.env.BASE_URL}images/products/churrasco-argentino.webp`
  },
  {
    id: 6,
    name: 'Costillas BBQ',
    description: 'Costillas de cerdo marinadas 12 horas, cocidas lentamente con salsa BBQ',
    price: 24.99,
    category: 'parrilladas',
    image: `${import.meta.env.BASE_URL}images/products/costillas-bbq.webp`
  },
  {
    id: 7,
    name: 'Nachos Supremos',
    description: 'Tortillas crujientes con guacamole, pico de gallo, sour cream y queso',
    price: 12.99,
    category: 'entradas',
    image: `${import.meta.env.BASE_URL}images/products/nachos-supremos.webp`
  },
  {
    id: 8,
    name: 'Alitas BBQ',
    description: '12 alitas de pollo con salsa BBQ, acompañadas de vegetales',
    price: 14.99,
    category: 'entradas',
    image: `${import.meta.env.BASE_URL}images/products/alitas-bbq.webp`
  },
  {
    id: 9,
    name: 'Quesadillas',
    description: 'Tortillas con queso fundido, pollo, pimientos y guacamole',
    price: 11.99,
    category: 'entradas',
    image: `${import.meta.env.BASE_URL}images/products/quesadillas.webp`
  },
  {
    id: 10,
    name: 'Limonada de Menta',
    description: 'Refrescante limonada natural con menta fresca y hielo',
    price: 4.99,
    category: 'bebidas',
    image: `${import.meta.env.BASE_URL}images/products/limonada-de-menta.webp`
  },
  {
    id: 11,
    name: 'Cerveza Artesanal',
    description: 'Cerveza rubia tipo IPA, servida bien fría',
    price: 6.99,
    category: 'bebidas',
    image: `${import.meta.env.BASE_URL}images/products/cerveza-artesanal.webp`
  },
  {
    id: 12,
    name: 'Mojito Clásico',
    description: 'Ron blanco, menta, lima, azúcar y soda',
    price: 9.99,
    category: 'bebidas',
    image: `${import.meta.env.BASE_URL}images/products/mojito-clasico.webp`
  },
  {
    id: 13,
    name: 'Brownie con Helado',
    description: 'Brownie de chocolate caliente con helado de vainilla',
    price: 8.99,
    category: 'postres',
    image: `${import.meta.env.BASE_URL}images/products/brownie-con-helado.webp`
  },
  {
    id: 14,
    name: 'Cheesecake',
    description: 'Cheesecake de frutos rojos con salsa de frambuesa',
    price: 7.99,
    category: 'postres',
    image: `${import.meta.env.BASE_URL}images/products/cheesecake.webp`
  },
  {
    id: 15,
    name: 'Tiramisú',
    description: 'Clásico italiano con mascarpone, café y cacao',
    price: 8.99,
    category: 'postres',
    image: `${import.meta.env.BASE_URL}images/products/tiramisu.webp`
  },
  {
    id: 16,
    name: 'Hamburguesa Vegetariana',
    description: 'Hamburguesa de garbanzos y espinacas con vegetales y queso',
    price: 15.99,
    category: 'hamburguesas',
    image: `${import.meta.env.BASE_URL}images/products/hamburguesa-vegetariana.webp`
  },
  {
    id: 17,
    name: 'Ensalada César',
    description: 'Lechuga romana, crutones, parmesano y aderezo césar',
    price: 10.99,
    category: 'entradas',
    image: `${import.meta.env.BASE_URL}images/products/ensalada-cesar.webp`
  },
  {
    id: 18,
    name: 'Agua Mineral',
    description: 'Agua mineral natural o con gas',
    price: 2.99,
    category: 'bebidas',
    image: `${import.meta.env.BASE_URL}images/products/agua-mineral.webp`
  }
];

export const categories: Category[] = [
  { id: 'todos', name: 'Todos' },
  { id: 'hamburguesas', name: 'Hamburguesas' },
  { id: 'parrilladas', name: 'Parrilladas' },
  { id: 'entradas', name: 'Entradas' },
  { id: 'bebidas', name: 'Bebidas' },
  { id: 'postres', name: 'Postres' }
];
