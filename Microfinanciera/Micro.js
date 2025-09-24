// Interactividad del mapa
    document.addEventListener('DOMContentLoaded', function() {
      // Mapa interactivo
      const markers = document.querySelectorAll('.branch-marker');
      const infoWindows = document.querySelectorAll('.branch-info');
      
      markers.forEach(marker => {
        marker.addEventListener('click', function() {
          const branch = this.getAttribute('data-branch');
          
          // Ocultar todas las ventanas de información
          infoWindows.forEach(info => {
            info.style.display = 'none';
          });
          
          // Mostrar la ventana correspondiente
          const targetInfo = document.getElementById(`${branch}-info`);
          if (targetInfo) {
            targetInfo.style.display = 'block';
            targetInfo.style.top = `${this.offsetTop - targetInfo.offsetHeight - 10}px`;
            targetInfo.style.left = `${this.offsetLeft}px`;
          }
        });
      });
      
      // Cerrar ventanas de información al hacer clic fuera
      document.addEventListener('click', function(e) {
        if (!e.target.closest('.branch-marker') && !e.target.closest('.branch-info')) {
          infoWindows.forEach(info => {
            info.style.display = 'none';
          });
        }
      });
      
      // Interactividad de las tarjetas de servicio
      const serviceCards = document.querySelectorAll('.service-card');
      
      serviceCards.forEach(card => {
        card.addEventListener('click', function() {
          const service = this.getAttribute('data-service');
          alert(`Has seleccionado: ${this.querySelector('h3').textContent}\n\nPróximamente podrás solicitar más información sobre este servicio.`);
        });
      });
      
      // Smooth scroll para enlaces internos
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          
          const targetId = this.getAttribute('href');
          if (targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        });
      });
      
      // Simulador de crédito
      document.getElementById('formSim').addEventListener('submit', (e)=>{
        e.preventDefault();
        const P = parseFloat(document.getElementById('monto').value||0);
        const tea = parseFloat(document.getElementById('tasa').value||0)/100;
        const n = parseInt(document.getElementById('meses').value||0,10);
        const i = Math.pow(1+tea, 1/12)-1; // TEM a partir de TEA
        const A = (i>0 && n>0) ? (P * i) / (1 - Math.pow(1+i, -n)) : 0;
        document.getElementById('cuota').textContent = 'S/ ' + A.toFixed(2);
      });
    });