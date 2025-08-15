/*
 * script.js
 *
 * Este archivo controla la interactividad de la página: genera la lista de invitados,
 * permite arrastrarlos y soltarlos sobre el plano y guarda la posición de cada
 * invitado en el almacenamiento local del navegador para que la organización se
 * mantenga al recargar la página.
 */

// Lista predeterminada de invitados. Modifica esta lista para personalizar los nombres.
const defaultGuests = [
  "ALEGRIA CAMPUZANO",
  "ALEGRIA VELEZ",
  "ALEJANDRA RIVAS",
  "ALEJANDRA NUÑEZ",
  "ALEX KRATOCHVILE",
  "AMELIA GRANDA",
  "ANA GARCIA",
  "ANITA NARVAEZ",
  "ANA BELEN BERMEO",
  "ANA LUCIA BERMEO",
  "ANDREA SEGOVIA",
  "ANDREA MALDONADO",
  "ANDREA MANTILLA",
  "ANDRES IZURIETA",
  "ANTONIA CARRION",
  "ANTONIO VASCONEZ",
  "ARIANA GRILLO",
  "ARMANDO FLORES",
  "BEGOÑA LEIVA",
  "BERTHA BORJA",
  "BLANCA MANCERO",
  "CAMILA PAZMIÑO",
  "CAMILA PROCEL",
  "CAMILA CADENA",
  "CAMILA GUARDERAS",
  "CARIDAD BERMEO",
  "CARLOS MARTIN SARZOSA",
  "CARMEN CORAL",
  "CARMEN VÁSCONEZ",
  "CAROLINA BERMEO",
  "CAROLINA VELASCO",
  "CAYETANO BERMEO",
  "CLAUDIA SEGOVIA",
  "CLAUDIA GARCIA SEGOVIA",
  "CRISTINA FLORES",
  "CRISTINA MANCERO",
  "DANIEL STREUBEL",
  "DANIEL VASQUEZ",
  "DANIEL PINTO",
  "DARIO GARCIA",
  "DAVID GARCIA",
  "DAVID BERGER",
  "DAVID MANCERO",
  "DAVID VITERI",
  "DIEGO BERMEO",
  "DOLORES FLORES",
  "DOMENICA RUEDA",
  "EDUARDO HERODIER",
  "ELENA ABASCAL",
  "ELIZABETH TERAN",
  "EMILIA ALVAREZ",
  "EMILIA FLORES",
  "EMILIO ARRIETA",
  "ENITA BERMEO",
  "ERIKA ROSALES",
  "ESTEBAN BERMEO",
  "ESTEBAN GARCIA",
  "ESTEBAN BERMEO SEVILLA",
  "FABIAN GARNIER",
  "ANA JULIA GUZMÁN",
  "FELIPE GARCIA",
  "FELIPE LARREA",
  "FELIPE GARCIA SEGOVIA",
  "FERNANDO GARZA",
  "FRANCISCO CASILLAS",
  "FRANCISCO VILLACRESES",
  "GABRIEL GARCIA",
  "GABRIELA MURRAY",
  "GABRIELA ULLOA",
  "GABRIELA IZURIETA",
  "GABRIELA MALO",
  "GIL BERMEO",
  "GINA VILLAREAL",
  "GLORIA DORADO",
  "GONZALO COBA",
  "HERNANDO RICO",
  "HUBERT OLBRICH",
  "HUGO ERAZO",
  "ILEANA BRUNA",
  "IÑIGO CARRILLO",
  "ISABEL TABORGA",
  "IVAN BELTRAN",
  "JACOBO CAMPUZANO",
  "JAEL ALVAREZ",
  "JAIME BENITEZ",
  "JAVIER MONTERROSA",
  "JESSICA BOLAÑOS",
  "JIMENA DEL SOLAR",
  "JOAQUIN ARRIETA",
  "JORGE BERMEO",
  "JOSE ESTEFAN",
  "JOSE MALO",
  "JOSE GARCIA",
  "JOSE RAMIREZ",
  "JUAN CARLOS ESPINOSA",
  "JUAN DIEGO BERMEO",
  "JUAN FRANCISCO BERMEO",
  "JUAN JAVIER GARCIA GUZMAN",
  "JUAN JORGE VILLOTA",
  "JUAN JOSÉ JARRÍN",
  "JUAN MARTIN FLORES",
  "JUAN MIGUEL GARCIA",
  "JULIA ARGUIÑANO",
  "KAROLA BOLAÑOS",
  "KATRINA RAWSON-MACKENZIE",
  "KEVIN WRIGHT",
  "LUCAS OUTUMURO",
  "LUCAS BERMEO",
  "LUCIA LANDIVAR",
  "LUIS MIGUEL BERMEO",
  "LUISA CADENA",
  "MANUEL SANMARTIN",
  "MANUEL JARAMILLO",
  "MARGARITA ORMAZA",
  "MARO CHRONOPOULOU",
  "MARIA SORIA",
  "MARIA ALEJANDRA BAZANTE",
  "MARIA AUGUSTA ORMAZA",
  "MARIA CLARA GUZMAN",
  "MARIA DE LOURDES MANCERO",
  "MARIA ELENA HOLGUIN",
  "MARIA EMILIA MOYANO",
  "MARIA ESTHER VASCONEZ",
  "MARIA FERNANDA ORMAZA",
  "MARIA ISABEL SEVILLA",
  "MARIA MERCEDES MONTALVO",
  "MARIA PAULA CARRILLO",
  "MARIA ZULEMA PACHECO",
  "MARIELENA MACIAS",
  "MARINA PUIGVENTOS",
  "MARTA WROBLEWSKA",
  "MARTHA DE GUZMAN",
  "MARTIN LOOR",
  "MARTIN CORDOVEZ",
  "MARTIN SANCHEZ",
  "MARTIN GARCIA GUZMAN",
  "MARTIN GARCIA",
  "MATEO DAVILA",
  "MATIAS DIB",
  "MICHAEL ROGERS",
  "MIGUEL GARCIA",
  "MONICA JARRIN",
  "MONICA PAZ Y MIÑO",
  "MONICA BERMEO",
  "NICOLAS BERMEO",
  "NICOLE MUÑOZ",
  "NICOLE DEL ALCAZAR",
  "NIEVES NAVARRETE",
  "PALOMA PIERINI",
  "PAMELA SALAZAR",
  "PAOLA CHIRIBOGA",
  "PAULA CASTILLO",
  "PAZ BERMEO",
  "PEDRO BARROS",
  "PERLA SANCHEZ",
  "PIERRE ZAGDOUN",
  "RAFAEL BERMEO",
  "RAFAELA BERMEO",
  "REGINA FLORES",
  "RICARDO VIEJO",
  "RICARDO CORAL",
  "ROBERTO PARRA",
  "RODRIGO JIMENEZ",
  "ROSA SEVILLA",
  "RYDER SEAMONS",
  "SARA BERMEO",
  "SEBASTIAN BERMEO",
  "SEBASTIAN CORTEZ",
  "SERGEY KATZ",
  "SILVANA ROMERO",
  "SOFIA SERRANO",
  "STEPHANIE SLOAN",
  "STEPHANIE CAÑAR",
  "TATI ALVAREZ",
  "TATIANA COSTA",
  "TREVOR HILTZ",
  "VERONICA BERMEO",
  "WENDY BUSTAMANTE",
  "XIMENA SANCHEZ",
  "DANIELA BELTRÁN",
  "FANNY ROMÁN",
  "IVÁN DARÍO BOTERO",
  "ASTRID SOLANO",
  "LAURA BOTERO Y NOVIO",
  "CAMILA CRUZ",
  "MARÍA PAULA DURÁN",
  "MAURICIO  BERMEO",
  "DAVID ZAMBRANO",
  "DIANA PONCE",
  "ALEXIS COSTA",
  "HIJA ALEXIS COSTA",
  "ALFONSO DARQUEA",
  "ESPOSA ALFONSO DARQUEA",
  "ANDRES AGUILAR",
  "ESPOSA ANDRÉS AGUILAR",
  "ANTONIO HOLGUIN",
  "PAREJA DE ANTONIO HOLGUIN",
  "FABIÃN MORA ALBAN",
  "PAREJA DE FABIÃN MORA ALBAN",
  "FERNANDO VILLACRESES",
  "PAREJA DE FERNANDO VILLACRESES",
  "FRANCISCO SALGADO E IVON PARDO",
  "PAREJA DE FRANCISCO SALGADO E IVON PARDO",
  "GONZALO LEON",
  "IVANA DACARETT",
  "JONNY SAA",
  "PAREJA DE JONNY SAA",
  "JOSE LUIS VITERI",
  "PAREJA DE JOSE LUIS VITERI",
  "JUAN CARLOS BERMEO",
  "ARIEL MANTILLA",
  "PABLO RIVADENEIRA",
  "PAREJA DE PABLO RIVADENEIRA",
  "RAUL AULESTIA  EDDY AUZ",
  "PAREJA DE RAUL AULESTIA  EDDY AUZ",
  "SEBASTIAN PUENTE",
  "KAROL THOMPSON",
  "SEBASTIAN SUASNAVAS",
  "PAREJA DE SEBASTIAN SUASNAVAS",
  "ISABEL CALISTO",
  "PAREJA DE ISABEL CALISTO",
  "SOLEDAD CALISTO",
  "PAREJA DE SOLEDAD CALISTO",
  "ESTEBAN CANDO",
  "PAREJA DE ESTEBAN CANDO",
  "ESTEBAN BERMEO VALENCIA",
  "CAROLINA REYES",
  "JUAN JOSÉ MUÑOZ",
  "DANIELA CASTILLO",
  "MARIO SALVADOR",
  "ANA REDROBÁN",
  "SAMANTHA AGUILAR"
];

// ---------------------------------------------------------------------------
// Configuración de mesas y asignaciones

// Constantes: número de mesas y número de asientos por mesa
const TABLE_COUNT = 23;
const SEATS_PER_TABLE = 10;

/*
 * Número de puestos por mesa.
 *
 * Por diseño, la Mesa 1 (índice 0) es una mesa especial con más
 * capacidad. El usuario indicó que en la mesa 1 hay 18 puestos,
 * por lo que se asignan 18 sillas a esa mesa. El resto de las
 * mesas tienen 10 puestos, con la posibilidad de ajustar este
 * array para modificar capacidades individuales. Si en el futuro
 * se desea que otra mesa tenga más puestos, basta con cambiar
 * el valor correspondiente en esta lista.
 */
const tableSeatCounts = [
  18, // Mesa 1 con 18 puestos
  10, 10, 10, 10, 10,
  10, // Mesa 7 ahora vuelve a tener 10 puestos
  10, 10, 10, 10, 10, 10,
  10, 10, 10, 10, 10, 10, 10,
  10, 10, 10
];

// Posiciones relativas de las mesas sobre el plano (valores en porcentaje). Cada
// objeto define left, top, width y height para la mesa correspondiente. Estos
// valores se calcularon manualmente para aproximar la ubicación de cada mesa
// según el plano proporcionado. Los índices se corresponden con los números de
// mesa (Mesa 1 → índice 0, Mesa 23 → índice 22).
const tablePositions = [
  // Mesa 1: ampliamos tamaño para acomodar 18 puestos
  { left: 15, top: 8, width: 14, height: 12 },  // Mesa 1 (18 puestos)
  { left: 27, top: 8, width: 10, height: 10 },  // Mesa 2
  { left: 39, top: 8, width: 10, height: 10 },  // Mesa 3
  { left: 51, top: 8, width: 10, height: 10 },  // Mesa 4
  { left: 63, top: 8, width: 10, height: 10 },  // Mesa 5
  { left: 27, top: 23, width: 10, height: 10 }, // Mesa 6
  { left: 39, top: 23, width: 14, height: 12 }, // Mesa 7 (novios, 18 puestos)
  { left: 51, top: 23, width: 10, height: 10 }, // Mesa 8
  { left: 15, top: 38, width: 10, height: 10 }, // Mesa 9
  { left: 27, top: 38, width: 10, height: 10 }, // Mesa 10
  { left: 39, top: 38, width: 10, height: 10 }, // Mesa 11
  { left: 51, top: 38, width: 10, height: 10 }, // Mesa 12
  { left: 63, top: 38, width: 10, height: 10 }, // Mesa 13
  { left: 15, top: 53, width: 10, height: 10 }, // Mesa 14
  { left: 27, top: 53, width: 10, height: 10 }, // Mesa 15
  { left: 39, top: 53, width: 10, height: 10 }, // Mesa 16
  { left: 51, top: 53, width: 10, height: 10 }, // Mesa 17
  { left: 63, top: 53, width: 10, height: 10 }, // Mesa 18
  { left: 15, top: 68, width: 10, height: 10 }, // Mesa 19
  { left: 27, top: 68, width: 10, height: 10 }, // Mesa 20
  { left: 39, top: 68, width: 10, height: 10 }, // Mesa 21
  { left: 51, top: 68, width: 10, height: 10 }, // Mesa 22
  { left: 63, top: 68, width: 10, height: 10 }  // Mesa 23
];

// Estructura de asignaciones por mesa: cada clave es el índice de mesa y el
// valor es un array de longitud SEATS_PER_TABLE con los ids de los invitados
// o null si el asiento está libre.
let tableAssignments = {};
// Mapeo de invitados a su mesa y asiento actual, para evitar duplicados al
// mover a un invitado de una mesa a otra.
let guestAssignment = {};

// Carga las asignaciones desde localStorage
// Si el script se actualiza (p. ej. se cambia la cantidad de puestos por mesa),
// asignamos un número de versión para limpiar las asignaciones almacenadas
const CURRENT_VERSION = '2';
try {
  if (localStorage.getItem('tableAssignmentsVersion') !== CURRENT_VERSION) {
    localStorage.removeItem('tableAssignments');
    localStorage.setItem('tableAssignmentsVersion', CURRENT_VERSION);
  }
} catch (e) {
  // Si el acceso a localStorage falla, simplemente ignoramos la versión
}
try {
  tableAssignments = JSON.parse(localStorage.getItem('tableAssignments')) || {};
  guestAssignment = {};
  // Asegura que todas las mesas existan y tengan el número correcto de asientos
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    if (!Array.isArray(tableAssignments[i])) {
      tableAssignments[i] = new Array(seatCount).fill(null);
    } else {
      // Completa con nulls si faltan asientos; recorta si hay de más
      if (tableAssignments[i].length < seatCount) {
        while (tableAssignments[i].length < seatCount) {
          tableAssignments[i].push(null);
        }
      } else if (tableAssignments[i].length > seatCount) {
        tableAssignments[i] = tableAssignments[i].slice(0, seatCount);
      }
    }
    // Construye guestAssignment inverso
    tableAssignments[i].forEach((guestId, seatIndex) => {
      if (guestId !== null && guestId !== undefined) {
        guestAssignment[guestId] = { table: i, seat: seatIndex };
      }
    });
  }
} catch (err) {
  // Inicializa estructuras vacías en caso de error
  tableAssignments = {};
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    tableAssignments[i] = new Array(seatCount).fill(null);
  }
  guestAssignment = {};
}

// Elimina las asignaciones antiguas basadas en cuadrícula, si existen
try {
  localStorage.removeItem('seatAssignments');
} catch (e) {
  // ignorar errores
}

// Al cargar el DOM construimos la interfaz
document.addEventListener('DOMContentLoaded', () => {
  const guestsContainer = document.getElementById('guests');
  // El contenedor de mesas ya no existe, ya que las mesas se dibujan sobre el plano
  const assignmentTableBody = document.querySelector('#assignment-table tbody');
  const exportButton = document.getElementById('export-button');
  const exportImageButton = document.getElementById('export-image-button');
  const floorPlan = document.getElementById('floor-plan');
  const floorPlanWrapper = document.getElementById('floor-plan-wrapper');
  const zoomRange = document.getElementById('zoom-range');
  const guestPanel = document.getElementById('guest-panel');

  // Configurar zoom inicial del plano
  if (zoomRange) {
    floorPlan.style.transform = 'scale(' + parseFloat(zoomRange.value) + ')';
    zoomRange.addEventListener('input', (e) => {
      const zoomValue = parseFloat(e.target.value);
      floorPlan.style.transform = 'scale(' + zoomValue + ')';
    });
  }

  // Panning mediante arrastre con el mouse
  let isPanning = false;
  let startX, startY, scrollLeft, scrollTop;
  floorPlanWrapper.addEventListener('mousedown', (e) => {
    // sólo drag izquierdo
    if (e.button !== 0) return;
    isPanning = true;
    floorPlanWrapper.classList.add('panning');
    startX = e.clientX;
    startY = e.clientY;
    scrollLeft = floorPlanWrapper.scrollLeft;
    scrollTop = floorPlanWrapper.scrollTop;
  });
  document.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    floorPlanWrapper.scrollLeft = scrollLeft - dx;
    floorPlanWrapper.scrollTop = scrollTop - dy;
  });
  document.addEventListener('mouseup', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });
  floorPlanWrapper.addEventListener('mouseleave', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });

  // Construye la lista de invitados disponibles (no asignados)
  const guests = defaultGuests.map((name, index) => ({ id: index.toString(), name }));
  function renderGuests() {
    guestsContainer.innerHTML = '';
    guests.forEach((guest) => {
      if (guestAssignment[guest.id] !== undefined) return; // skip assigned
      const li = document.createElement('li');
      li.textContent = guest.name;
      li.classList.add('guest');
      li.setAttribute('draggable', 'true');
      li.dataset.id = guest.id;
      li.addEventListener('dragstart', handleGuestDragStart);
      li.addEventListener('dragend', handleDragEnd);
      guestsContainer.appendChild(li);
    });
  }

  // Construye las mesas con sus asientos
  function renderTables() {
    // Elimina cualquier superposición existente
    const floorPlanEl = document.getElementById('floor-plan');
    document.querySelectorAll('.table-overlay').forEach((el) => el.remove());
    // Elimina elementos de asientos antiguos de versiones previas
    document.querySelectorAll('.seat-assignment').forEach((el) => el.remove());
    // También elimina cualquier asiento suelto que no esté dentro de una superposición
    document.querySelectorAll('.seat-slot').forEach((el) => el.remove());
    for (let i = 0; i < TABLE_COUNT; i++) {
      const pos = tablePositions[i] || { left: 0, top: 0, width: 10, height: 10 };
      const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
      // Crea el contenedor de la mesa
      const overlay = document.createElement('div');
      overlay.classList.add('table-overlay');
      overlay.dataset.tableIndex = i;
      // Posición y tamaño en porcentaje
      overlay.style.left = pos.left + '%';
      overlay.style.top = pos.top + '%';
      overlay.style.width = pos.width + '%';
      overlay.style.height = pos.height + '%';
      // Contenedor de sillas, utilizado para posicionar asientos absolutmente
      const seatsGrid = document.createElement('div');
      seatsGrid.classList.add('seats-grid');
      // Permitir soltar sobre el contenedor para asignar al primer asiento libre
      overlay.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      overlay.addEventListener('drop', (e) => {
        e.preventDefault();
        const guestId = e.dataTransfer.getData('guest-id');
        if (!guestId) return;
        assignGuestToTable(guestId, i);
      });
      // Agrega grid al overlay
      overlay.appendChild(seatsGrid);
      floorPlanEl.appendChild(overlay);
      // Posicionar asientos de forma circular tras una pequeña pausa para obtener dimensiones
      requestAnimationFrame(() => {
        createSeatsForTable(overlay, i);
      });
    }
  }

  /**
   * Crea y posiciona los asientos para una mesa concreta de forma circular.
   * @param {HTMLElement} seatsContainer - contenedor (.seats-grid) donde se insertan los asientos
   * @param {number} tableIndex - índice de la mesa
   */
  function createSeatsForTable(overlayEl, tableIndex) {
    // Usa el contenedor de asientos (primer hijo) si existe, de lo contrario usa el overlay
    const seatsContainer = overlayEl.querySelector('.seats-grid') || overlayEl;
    // Limpia asientos existentes
    seatsContainer.innerHTML = '';
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Configuración de tamaño y radio en porcentaje para posición relativa.
    // Si la mesa tiene muchas sillas, reducimos el tamaño y aumentamos el radio.
    // Ajustamos tamaño y radio en función de la cantidad de asientos.
    // Para mesas con 13 o más puestos (por ejemplo 18), reducimos
    // significativamente el tamaño y usamos un radio mayor para separar los asientos.
    let seatSizePercent;
    let radiusPercent;
    if (seatCount >= 13) {
      seatSizePercent = 10;    // asientos pequeños para mesas grandes
      radiusPercent = 45;
    } else {
      seatSizePercent = 16;    // asientos más grandes para mesas de 10
      radiusPercent = 42;
    }
    for (let j = 0; j < seatCount; j++) {
      const angle = (2 * Math.PI * j) / seatCount - Math.PI / 2; // comienza desde la parte superior
      const seatLeftPercent = 50 + radiusPercent * Math.cos(angle) - seatSizePercent / 2;
      const seatTopPercent = 50 + radiusPercent * Math.sin(angle) - seatSizePercent / 2;
      const seatSlot = document.createElement('div');
      seatSlot.classList.add('seat-slot');
      seatSlot.dataset.tableIndex = tableIndex.toString();
      seatSlot.dataset.seatIndex = j.toString();
      seatSlot.style.width = seatSizePercent + '%';
      seatSlot.style.height = seatSizePercent + '%';
      seatSlot.style.left = seatLeftPercent + '%';
      seatSlot.style.top = seatTopPercent + '%';
      // Si el asiento está ocupado, mostramos el nombre y botón de eliminar
      const guestId = tableAssignments[tableIndex][j];
      if (guestId !== null && guestId !== undefined) {
        seatSlot.classList.add('occupied');
        seatSlot.dataset.guestId = guestId;
        const seatName = document.createElement('span');
        seatName.classList.add('seat-name');
        const fullName = defaultGuests[parseInt(guestId, 10)];
        seatName.textContent = getInitials(fullName);
        seatName.title = fullName;
        seatSlot.appendChild(seatName);
        const removeBtn = document.createElement('button');
        removeBtn.classList.add('remove-seat');
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          removeGuestFromTable(tableIndex, j, guestId);
        });
        seatSlot.appendChild(removeBtn);
        // Permitir arrastrar el asiento para mover al invitado
        seatSlot.setAttribute('draggable', 'true');
        seatSlot.addEventListener('dragstart', handleSeatDragStart);
      }
      // Eventos para permitir soltar invitados en asientos específicos
      seatSlot.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      seatSlot.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const guestId = e.dataTransfer.getData('guest-id');
        if (!guestId) return;
        assignGuestToSeat(guestId, tableIndex, j);
      });
      seatsContainer.appendChild(seatSlot);
    }
  }

  // Actualiza la tabla de asignaciones a la derecha
  function updateAssignmentTable() {
    if (!assignmentTableBody) return;
    assignmentTableBody.innerHTML = '';
    for (let i = 0; i < TABLE_COUNT; i++) {
      const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
      for (let j = 0; j < seatCount; j++) {
        const guestId = tableAssignments[i][j];
        if (guestId !== null && guestId !== undefined) {
          const tr = document.createElement('tr');
          const tdTable = document.createElement('td');
          tdTable.textContent = i + 1;
          const tdName = document.createElement('td');
          tdName.textContent = defaultGuests[parseInt(guestId, 10)];
          tr.appendChild(tdTable);
          tr.appendChild(tdName);
          assignmentTableBody.appendChild(tr);
        }
      }
    }
  }

  // Exporta un archivo CSV con las asignaciones actuales
  if (exportButton) {
    exportButton.addEventListener('click', () => {
      let csvContent = 'Mesa,Invitado\n';
      for (let i = 0; i < TABLE_COUNT; i++) {
        const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
        for (let j = 0; j < seatCount; j++) {
          const guestId = tableAssignments[i][j];
          if (guestId !== null && guestId !== undefined) {
            const name = defaultGuests[parseInt(guestId, 10)];
            csvContent += `${i + 1},${name}\n`;
          }
        }
      }
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asignaciones.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Exporta la imagen del seating chart utilizando html2canvas
  if (exportImageButton) {
    exportImageButton.addEventListener('click', () => {
      const target = document.getElementById('floor-plan');
      if (!target || typeof html2canvas === 'undefined') return;
      // Genera una captura con mayor escala para mejor resolución
      html2canvas(target, { scale: 3, useCORS: true, backgroundColor: null }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'seating-chart.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    });
  }

  // Función para asignar un invitado a la primera silla libre de una mesa
  function assignGuestToTable(guestId, tableIndex) {
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Busca la primera silla vacía
    for (let seatIndex = 0; seatIndex < seatCount; seatIndex++) {
      if (tableAssignments[tableIndex][seatIndex] === null || tableAssignments[tableIndex][seatIndex] === undefined) {
        assignGuestToSeat(guestId, tableIndex, seatIndex);
        return;
      }
    }
    // Si no hay sillas libres, no se realiza la asignación
  }

  // Función para asignar un invitado a una silla específica de una mesa
  function assignGuestToSeat(guestId, tableIndex, seatIndex) {
    // Si el invitado ya está asignado a otra silla, lo removemos primero
    if (guestAssignment[guestId]) {
      const prevTable = guestAssignment[guestId].table;
      const prevSeat = guestAssignment[guestId].seat;
      if (prevTable !== tableIndex || prevSeat !== seatIndex) {
        // Elimina de la mesa anterior
        tableAssignments[prevTable][prevSeat] = null;
      }
    }
    // Si la silla objetivo está ocupada por otro invitado, lo eliminamos
    const existingGuestId = tableAssignments[tableIndex][seatIndex];
    if (existingGuestId !== null && existingGuestId !== undefined && existingGuestId !== guestId) {
      tableAssignments[tableIndex][seatIndex] = null;
      delete guestAssignment[existingGuestId];
    }
    // Actualiza la estructura de asignaciones
    tableAssignments[tableIndex][seatIndex] = guestId;
    guestAssignment[guestId] = { table: tableIndex, seat: seatIndex };
    // Actualiza el almacenamiento local
    updateLocalStorage();
    // Vuelve a pintar la interfaz
    renderGuests();
    renderTables();
    updateAssignmentTable();
  }

  // Elimina a un invitado de una mesa específica
  function removeGuestFromTable(tableIndex, seatIndex, guestId) {
    tableAssignments[tableIndex][seatIndex] = null;
    delete guestAssignment[guestId];
    updateLocalStorage();
    renderGuests();
    renderTables();
    updateAssignmentTable();
  }

  // Maneja el inicio del arrastre desde la lista de invitados
  function handleGuestDragStart(e) {
    e.dataTransfer.setData('guest-id', e.currentTarget.dataset.id);
  }

  // Maneja el inicio del arrastre desde un asiento ocupado
  function handleSeatDragStart(e) {
    const guestId = e.currentTarget.dataset.guestId;
    const tableIndex = e.currentTarget.dataset.tableIndex;
    const seatIndex = e.currentTarget.dataset.seatIndex;
    e.dataTransfer.setData('guest-id', guestId);
    e.dataTransfer.setData('from-table-index', tableIndex);
    e.dataTransfer.setData('from-seat-index', seatIndex);
  }

  // Maneja el fin del arrastre (para resetear estilos si se necesitara)
  function handleDragEnd(e) {
    // En la implementación actual no hay estilos de arrastre persistentes
  }

  // Permitir eliminar un asiento soltándolo de vuelta en el panel de invitados
  guestPanel.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  guestPanel.addEventListener('drop', (e) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('guest-id');
    const fromTable = e.dataTransfer.getData('from-table-index');
    const fromSeat = e.dataTransfer.getData('from-seat-index');
    if (guestId && fromTable !== '' && fromSeat !== '') {
      // Elimina la asignación de la mesa y devuelve al invitado
      removeGuestFromTable(parseInt(fromTable, 10), parseInt(fromSeat, 10), guestId);
    }
  });

  // Al cargar la página renderiza todo
  renderGuests();
  renderTables();
  updateAssignmentTable();
});

// Guarda las asignaciones en localStorage
function updateLocalStorage() {
  localStorage.setItem('tableAssignments', JSON.stringify(tableAssignments));
}

// Obtiene las iniciales o primeras palabras de un nombre completo para mostrar en el asiento
function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length >= 2) {
    return parts[0] + ' ' + parts[1][0] + '.';
  }
  return parts[0];
}