interface RestaurantConfig {
  whatsapp: {
    number: string;
    enabled: boolean;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}

export const config: RestaurantConfig = {
  whatsapp: {
    number: '593994494004',
    enabled: true
  },
  contact: {
    email: 'contacto@saborfuego.demo',
    phone: '+1 (555) 123-4567',
    address: '123 Calle Principal, Ciudad Demo'
  },
  hours: {
    weekdays: 'Lun - Vie: 11:00 - 22:00',
    saturday: 'Sáb: 12:00 - 23:00',
    sunday: 'Dom: 12:00 - 21:00'
  }
};


export const developerConfig = {
  name: 'CK Systems',
  slogan: 'Ingeniería de software e innovación digital',
  website: '',
} as const;
