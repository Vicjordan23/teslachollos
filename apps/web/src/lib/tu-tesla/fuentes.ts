/** Fuentes consultadas el 23/12/2026. El manual cambia con cada versión de software: revisar si Tesla renueva un modelo. */
export const FECHA_FUENTES = "23/12/2026";
export const FECHA_ISO = "2026-12-23";

const manual = (modelo: "modely" | "model3", guid: string) => `https://www.tesla.com/ownersmanual/${modelo}/es_es/GUID-${guid}.html`;
const Y = "manual del Model Y";
const T = "manual del Model 3";

export const F = {
  evdb: { texto: "EV Database, fichas del Model 3 y del Model Y", url: "https://ev-database.org/" },
  dimensionesY: { texto: `Dimensiones, ${Y}`, url: manual("modely", "1E76B638-7B12-4D9A-8767-94B7F1E92A0E") },
  dimensiones3: { texto: `Dimensiones, ${T}`, url: manual("model3", "56562137-FC31-4110-A13C-9A9FC6657BF0") },
  ruedasY: { texto: `Ruedas y neumáticos, ${Y}`, url: manual("modely", "FDDB10EF-FFA9-46EB-B8CC-03614AE92B6B") },
  ruedas3: { texto: `Ruedas y neumáticos, ${T}`, url: manual("model3", "FDDB10EF-FFA9-46EB-B8CC-03614AE92B6B") },
  neumaticos: { texto: `Cuidado de los neumáticos, ${Y}`, url: manual("modely", "94F63B13-EA2C-45D9-83AB-5DCA6295D587") },
  remolqueY: { texto: `Remolque y accesorios, ${Y}`, url: manual("modely", "A6D6CF75-C9CA-4140-97FA-341E27E3B4D8") },
  remolque3: { texto: `Remolque y accesorios, ${T}`, url: manual("model3", "BD9A38D5-4410-45A3-8337-BDF7342750F3") },
  cargaVehiculo: { texto: `Carga del vehículo, ${Y}`, url: manual("modely", "877ACE2D-B62F-4596-A6AD-A74F7905741C") },
  ninosY: { texto: `Asientos infantiles, ${Y}`, url: manual("modely", "AF5E4CCC-E4C1-4158-9A7C-66C226BEBDBA") },
  ninos3: { texto: `Asientos infantiles, ${T}`, url: manual("model3", "BD88652C-E641-4889-B7DF-6A4E32727388") },
  almacen: { texto: `Almacenamiento interior, ${Y}`, url: manual("modely", "9132FB9A-EB20-4C5A-91B8-9FC754CB813D") },
  llaves: { texto: `Llaves, ${Y}`, url: manual("modely", "E004FAB7-1C71-448F-9492-CACF301304D2") },
  cambio: { texto: `Cambio, ${Y}`, url: manual("modely", "E9B387D7-AFEF-4AAF-8685-4FE71E09287D") },
  escobillas: { texto: `Escobillas, rociadores y líquido, ${Y}`, url: manual("modely", "197C481B-B4D4-4973-9772-2AF488442CE1") },
  usb: { texto: `Requisitos de la unidad USB, ${Y}`, url: manual("modely", "F311BBCA-2532-4D04-B88C-DBA784ADEE21") },
  dashcam: { texto: `Dashcam, ${Y}`, url: manual("modely", "3BCC07CE-5EA2-4F40-99D1-27690898FF3C") },
  frio: { texto: `Consejos para climas fríos, ${Y}`, url: manual("modely", "F907200E-A619-4A95-A0CF-94E0D03BEBEF") },
  bateria: { texto: `Batería de alta tensión, ${Y}`, url: manual("modely", "7FE78D73-0A17-47C4-B21B-54F641FFAEF4") },
  saludBateria: { texto: `Estado de la batería, ${Y}`, url: manual("modely", "B9807218-7291-4F68-9AFF-7C525CF498F3") },
  carga: { texto: `Instrucciones de carga, ${Y}`, url: manual("modely", "BEE08D47-0CE0-4BDD-83F2-9854FB3D578F") },
  limpieza: { texto: `Limpieza, ${Y}`, url: manual("modely", "65384C1F-86F2-44E8-A8BC-8A12E7E00A40") },
  pantalla: { texto: `Pantalla táctil, ${Y}`, url: manual("modely", "518C51C1-E9AC-4A68-AE12-07F4FF8C881E") },
  etiquetas: { texto: `Etiquetas de identificación, ${Y}`, url: manual("modely", "B27A666D-866B-4766-B690-CCD1B66E2134") },
  capo: { texto: `Apertura del capó sin electricidad, ${Y}`, url: manual("modely", "34181E3A-B4A7-4658-906A-38C6647B5664") },
  alertasY: { texto: `Alertas, ${Y}`, url: manual("modely", "9A3F0F72-71F4-433D-B68B-0A472A9359DF") },
};
