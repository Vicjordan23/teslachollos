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

/** Manual completo en PDF (software 2025.14, Europa) y guías «Hágalo usted mismo» de Tesla, consultados el 28/12/2026. */
const pdf = (carpeta: string) => `https://service.tesla.com/docs/Public/OwnersManual/${carpeta}/es_es/Owners_Manual.pdf`;
const guiaTesla = (modelo: "modely" | "model3", guid: string) => `https://service.tesla.com/docs/Public/diy/${modelo}/es_es/GUID-${guid}.html`;
export const FECHA_MANUAL: [string, string] = ["28/12/2026", "2026-12-28"];

export const M = {
  y: { texto: "Manual del Model Y desde 2025, en PDF (Tesla)", url: pdf("modely") },
  t: { texto: "Manual del Model 3 desde 2024, en PDF (Tesla)", url: pdf("model3") },
  yAnterior: { texto: "Manual del Model Y de 2020 a 2024, en PDF (Tesla)", url: pdf("2020_2024_modely") },
  tAnterior: { texto: "Manual del Model 3 de 2017 a 2023, en PDF (Tesla)", url: pdf("2017_2023_model3") },
  tapacubos: { texto: "Desmontaje e instalación de los tapacubos (Tesla)", url: guiaTesla("modely", "377C88DB-7FBE-4320-BC1A-0A01AF48005C") },
  tuercas: { texto: "Retirada e instalación de las cubiertas de tuercas (Tesla)", url: guiaTesla("modely", "05BE6CE8-ABC4-4F22-90A8-5DE9C10074FF") },
  guardabarrosY: { texto: "Instalación de los guardabarros, Model Y (Tesla)", url: guiaTesla("modely", "ED646DEF-9970-4AEB-B06E-4EE3D3D54457") },
  guardabarros3: { texto: "Instalación de los guardabarros, Model 3 desde 2024 (Tesla)", url: guiaTesla("model3", "6E06A861-950A-45EA-BCEB-E445A9BB2F7A") },
  guardabarros3Anterior: { texto: "Instalación de los guardabarros, Model 3 de 2017 a 2023 (Tesla)", url: guiaTesla("model3", "6D7FADDC-2725-4E1F-90CA-67B514864C24") },
  baca: { texto: "Instalación de la baca (Tesla)", url: guiaTesla("model3", "6DCDF651-E315-408D-B2AB-ED29D9038777") },
  amortiguadorCapo: { texto: "Sustitución de los amortiguadores del capó (Tesla)", url: guiaTesla("modely", "9EE66108-F5F4-4F26-BA6E-DD6ACA347785") },
  amortiguadorMaletero: { texto: "Sustitución de los amortiguadores del maletero manual (Tesla)", url: guiaTesla("model3", "1D824F2F-82DE-4547-A4FD-88607361CC5D") },
  hepa: { texto: "Sustitución de los filtros HEPA (Tesla)", url: guiaTesla("modely", "80B910A3-D8A6-4F15-BC53-3279B923C43D") },
  luzPuerta: { texto: "Instalación de las luces de proyección (Tesla)", url: guiaTesla("modely", "CB15603E-D6A2-4E0D-86D4-D951EC060DD1") },
  luzSuelo: { texto: "Inspección de las luces de iluminación del suelo (Tesla)", url: guiaTesla("modely", "B3F54F34-753D-4DE5-A836-0BE71A403F64") },
  luzFrunkY: { texto: "Luces del maletero delantero, Model Y desde 2025 (Tesla)", url: guiaTesla("modely", "251E251E-24E8-4E68-8D7A-330CB273C806") },
  luzFrunkYAnterior: { texto: "Luces del maletero delantero, Model Y de 2020 a 2024 (Tesla)", url: guiaTesla("modely", "A291E470-AD02-48C4-8B79-D4AD2914CC45") },
  luzFrunk3: { texto: "Luces del maletero delantero, Model 3 desde 2024 (Tesla)", url: guiaTesla("model3", "7B957CA9-6356-4642-A1D4-74AAA7D2EDF9") },
  pelicula: { texto: "Instalación del kit de película protectora de pintura (Tesla)", url: guiaTesla("model3", "2F1B673E-A1F4-4A4C-BDA9-BF43412035F1") },
  pilaLlave: { texto: "Sustitución de la batería de la llave inteligente (Tesla)", url: guiaTesla("model3", "049829F3-D101-4EDB-B878-36AE0644E2A7") },
  reposacabezas: { texto: "Desinstalación de los reposacabezas delanteros (Tesla)", url: guiaTesla("model3", "526DA5CA-ABDF-4129-8E1A-02BE42749E81") },
  frenosAsentar: { texto: "Asentamiento de los frenos (Tesla)", url: guiaTesla("modely", "D49F81B4-8E10-4A24-871E-5EF2F30C8285") },
  frenosPiedra: { texto: "Eliminación de piedras de la protección del freno (Tesla)", url: guiaTesla("modely", "6011D4C6-A81C-4700-A5D2-31727809ED57") },
  hieloTirador: { texto: "Eliminación de hielo del tirador de la puerta (Tesla)", url: guiaTesla("model3", "220F264E-504E-444C-98D6-16A78CC12EDC") },
  wd40: { texto: "Aplicación de WD-40 en los tiradores (Tesla)", url: guiaTesla("modely", "41052CF5-1F9C-4ABA-9F13-780C7569214C") },
  ventanas: { texto: "Calibración de las ventanas (Tesla)", url: guiaTesla("modely", "B6C81FC2-A37C-462B-8A71-FDE0F7B0734E") },
  camaras: { texto: "Calibración de las cámaras (Tesla)", url: guiaTesla("modely", "D6F7D1BC-193D-4A2E-99B0-E3BA3D41BDE2") },
  bluetooth: { texto: "Resolución de problemas de Bluetooth (Tesla)", url: guiaTesla("modely", "D1B313C0-1FE6-4841-AEE2-661ACBDF3838") },
  wifi: { texto: "Wi-Fi (Tesla)", url: guiaTesla("modely", "D85DA344-866D-4E78-A6B1-E8C2767969F0") },
  arrancarApp: { texto: "Desbloqueo y arranque con la aplicación móvil (Tesla)", url: guiaTesla("modely", "53651B16-A2E3-4118-933E-B5F41C74D433") },
  apagar: { texto: "Reinicio y ciclo de apagado y encendido (Tesla)", url: guiaTesla("modely", "3DD9AF14-7083-421A-8E4D-8B40B1C77403") },
  intervalos: { texto: "Intervalos de servicio del vehículo (Tesla)", url: guiaTesla("modely", "A84FDD77-7A8C-42F6-9385-E3F9CEE245A4") },
};
