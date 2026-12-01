import type { Dish, Category } from '../types/restaurant'

export const dishes: Dish[] = [
  {
    id: 1,
    name: 'Hamburguesa Clásica',
    description: 'Carne angus 200g, lechuga, tomate, cebolla, queso cheddar y salsa especial',
    price: 14.99,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Hamburguesa BBQ',
    description: 'Carne angus 200g, bacon crujiente, cebolla caramelizada, queso y salsa BBQ casera',
    price: 16.99,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Hamburguesa Doble',
    description: 'Doble carne angus 200g, queso doble, bacon, huevo y vegetales frescos',
    price: 18.99,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&h=400&fit=crop'
  },
  {
    id: 4,
    name: 'Parrillada para Dos',
    description: 'Costilla, churrasco, chorizo, morcilla, pollo y acompañamientos',
    price: 45.99,
    category: 'parrilladas',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&h=400&fit=crop'
  },
  {
    id: 5,
    name: 'Churrasco Argentino',
    description: 'Corte premium 300g con chimichurri casero y papas rústicas',
    price: 28.99,
    category: 'parrilladas',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=400&fit=crop'
  },
  {
    id: 6,
    name: 'Costillas BBQ',
    description: 'Costillas de cerdo marinadas 12 horas, cocidas lentamente con salsa BBQ',
    price: 24.99,
    category: 'parrilladas',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&h=400&fit=crop'
  },
  {
    id: 7,
    name: 'Nachos Supremos',
    description: 'Tortillas crujientes con guacamole, pico de gallo, sour cream y queso',
    price: 12.99,
    category: 'entradas',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&h=400&fit=crop'
  },
  {
    id: 8,
    name: 'Alitas BBQ',
    description: '12 alitas de pollo con salsa BBQ, acompañadas de vegetales',
    price: 14.99,
    category: 'entradas',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&h=400&fit=crop'
  },
  {
    id: 9,
    name: 'Quesadillas',
    description: 'Tortillas con queso fundido, pollo, pimientos y guacamole',
    price: 11.99,
    category: 'entradas',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&h=400&fit=crop'
  },
  {
    id: 10,
    name: 'Limonada de Menta',
    description: 'Refrescante limonada natural con menta fresca y hielo',
    price: 4.99,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&h=400&fit=crop'
  },
  {
    id: 11,
    name: 'Cerveza Artesanal',
    description: 'Cerveza rubia tipo IPA, servida bien fría',
    price: 6.99,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&h=400&fit=crop'
  },
  {
    id: 12,
    name: 'Mojito Clásico',
    description: 'Ron blanco, menta, lima, azúcar y soda',
    price: 9.99,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&h=400&fit=crop'
  },
  {
    id: 13,
    name: 'Brownie con Helado',
    description: 'Brownie de chocolate caliente con helado de vainilla',
    price: 8.99,
    category: 'postres',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&h=400&fit=crop'
  },
  {
    id: 14,
    name: 'Cheesecake',
    description: 'Cheesecake de frutos rojos con salsa de frambuesa',
    price: 7.99,
    category: 'postres',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=400&fit=crop'
  },
  {
    id: 15,
    name: 'Tiramisú',
    description: 'Clásico italiano con mascarpone, café y cacao',
    price: 8.99,
    category: 'postres',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop'
  },
  {
    id: 16,
    name: 'Hamburguesa Vegetariana',
    description: 'Hamburguesa de garbanzos y espinacas con vegetales y queso',
    price: 15.99,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&h=400&fit=crop'
  },
  {
    id: 17,
    name: 'Ensalada César',
    description: 'Lechuga romana, crutones, parmesano y aderezo césar',
    price: 10.99,
    category: 'entradas',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&h=400&fit=crop'
  },
  {
    id: 18,
    name: 'Agua Mineral',
    description: 'Agua mineral natural o con gas',
    price: 2.99,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&h=400&fit=crop'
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
