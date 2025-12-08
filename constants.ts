import { StyleOption } from './types';

export const DEFAULT_MESSAGE = "¡Feliz Navidad y Próspero Año Nuevo!";

// Using the same placeholder from the design
export const DEFAULT_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuBKmGkib1goiGGzVoxDLjh0oS4o719E9JyAdnXfuxZevYDVCLmj0AGAep8siCMIW3QyVE4DaM6NpYh4dWMWOzWpn4pxPlYP7xlyhCq4kzmZ4kWNsbsurfhxdyPE1fFBAxscxYJDAQIkoHmRAbid1wkOZqu8SamLwtnveSoSK13WtMutb4bHqVlPjBxaCiRDVZ72Dr8CioAXNSqN3C5c1zqgbBO5TpdwuuwPNRdj7JK7QMSl8lsvKB0cElKcfs-mz7yJGbsQKOzDb1Y";

export const STYLES: StyleOption[] = [
  {
    id: 'fireplace',
    name: 'Salón con Chimenea',
    thumbnailUrl: 'https://content.elmueble.com/medio/2025/12/04/salon-de-la-casa-de-navidad-de-el-mueble-2025_756e85b0_251204133523_900x900.webp',
    promptModifier: 'in a cozy living room with a crackling fireplace and christmas decorations'
  },
  {
    id: 'village',
    name: 'Pueblo Nevado',
    thumbnailUrl: 'https://media.istockphoto.com/id/529316941/es/foto/d%C3%ADa-de-invierno.jpg?s=612x612&w=0&k=20&c=LOIH_Eisv3v7uzLveAdZB0_pq9Ua1h4X0JShBtbegdM=',
    promptModifier: 'in a snowy christmas village with festive lights'
  },
  {
    id: 'forest',
    name: 'Bosque Mágico',
    thumbnailUrl: 'https://wallpapers.com/images/hd/explorael-bosque-magico-3rqq66qr0zvfx9xj.jpg',
    promptModifier: 'in a magical winter forest with snow covered pine trees'
  },
  {
    id: 'cozy',
    name: 'Estilo Acogedor',
    thumbnailUrl: 'https://content.elmueble.com/medio/2024/01/29/salon-moderno-con-doble-cortina-y-sofas-azules_366462b9_00557367_240129104407_900x900.jpg',
    promptModifier: 'with a warm, cozy, soft lighting christmas atmosphere'
  }
];