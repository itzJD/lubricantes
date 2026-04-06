export interface Vendedor {
  slug: string;
  nombre: string;
  cargo: string;
  telefono: string;
  email: string;
  whatsapp: string;
  especialidad: string;
  imagen: string;
  social: {
    instagram?: string;
    linkedin?: string;
  };
}
