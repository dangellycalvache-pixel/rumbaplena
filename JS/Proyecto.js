
// menu nav en todas las paginas




class MiMenu extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
     <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow ">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">RUMBA PLENA</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="index.html">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="Nosotros.html">Nostros</a>
        </li>
        <li class="nav-item">
          <a class="nav-link " href="Stilos_baile.html" >Estilo de baile</a>
        </li>
      </ul>
      
    </div>
  </div>
</nav>
    `;
  }
}
customElements.define('mi-menu', MiMenu);

// footer

class mifooter extends HTMLElement {

  connectedCallback() {

    this.innerHTML = `

    





  <footer class="bg-dark text-light pt-5 pb-4">

    <div class="container text-center text-md-start">

        <div class="row">

            <div class="col-md-4 col-lg-4 col-xl-3 mx-auto mt-3">

                <h5 class="text-uppercase mb-4 font-weight-bold text-warning">Rumba Plena</h5>

                <p>Aprende a bailar con los mejores profesionales. Transformamos tu ritmo y tu vida, un paso a la vez.</p>

            </div>









            <div class="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">

                <h5 class="text-uppercase mb-4 font-weight-bold text-warning">Enlaces</h5>

                <p><a href="index.html" class=" foter_link text-light text-decoration-none">Home</a></p>

                <p><a href="Stilos_baile.html" class="text-light text-decoration-none">Clases</a></p>

                <p><a href="Nosotros.html" class="text-light text-decoration-none">Nosotros</a></p>

            </div>









            <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">

                <h5 class="text-uppercase mb-4 font-weight-bold text-warning">Contacto</h5>

                <p><i class="fas fa-home mr-3"></i> AV.6 #17N-36...2do piso,Cali</p>

                <p><i class="fas fa-envelope mr-3"></i> rumbaplenav@gmail.com</p>

                <p><i class="fas fa-phone mr-3"></i> +57 300 418 7878</p>

            </div>

        </div>









        <hr class="mb-4">









        <div class="row align-items-center">

            <div class="col-md-7 col-lg-8">

                <p>© 2024 Todos los derechos reservados: 

                    <a href="#" class="text-decoration-none"><strong class="text-warning">Rumba Plena</strong></a>

                </p>

            </div>

            <div class="col-md-5 col-lg-4">

                <div class="text-center text-md-end">

                    </div>

            </div>

        </div>

    </div>

</footer>

`;





  }

}

customElements.define('mi-footer', mifooter);

// agenda

document.addEventListener("DOMContentLoaded", () => {
  // DROPDOWN
const dropdown = document.getElementById("dropdown");
const btn = document.getElementById("dropdownBtn");

btn.addEventListener("click", () => {
  dropdown.classList.toggle("active");
});

// SELECCIÓN
document.querySelectorAll(".dropdown-content div").forEach(item => {
  item.addEventListener("click", () => {
    btn.innerText = item.innerText;
    document.getElementById("nombreBaile").value = item.innerText;
    dropdown.classList.remove("active");
  });
});

// WHATSAPP
document.getElementById('formReserva').addEventListener('submit', function(e) {
  e.preventDefault();

  const telefono = "573004187878";

  const nombre = document.getElementById('inputNombre').value;
  const whatsappUser = document.getElementById('inputWhatsapp').value;
  const clase = document.getElementById('nombreBaile').value;
  const fecha = document.getElementById('inputFecha').value;
  const hora = document.getElementById('inputHora').value;

  const mensaje = `Hola, me gustaría agendar una clase:\n
Nombre: ${nombre}
WhatsApp: ${whatsappUser}
Clase: ${clase}
Fecha: ${fecha}
Hora: ${hora}`;

  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, '_blank');
});

});