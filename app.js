// Esperar a que todo el documento HTML esté cargado antes de ejecutar jQuery
$(document).ready(function () {

    // 1. EFECTO JQUERY: slideToggle() al hacer clic en el botón de guía
    $("#btn-ayuda").on("click", function () {
        $("#panel-ayuda").slideToggle(300);
    });

    // 2. EVENTOS DE MOUSE (hover y click) en las tarjetas de KPIs
    $(".kpi-card").hover(
        function () {
            // Al pasar el cursor (mouseenter)
            let info = $(this).data("detalle");
            $("#visor-detalle").hide().html("<strong>Detalle rápido:</strong> " + info).fadeIn(200);
        },
        function () {
            // Al retirar el cursor (mouseleave)
            $(this).css("border-left-color", "#2563eb");
        }
    );

    $(".kpi-card").on("click", function () {
        $(this).css("border-left-color", "#16a34a");
        let titulo = $(this).find(".kpi-etiqueta").text();
        let valor = $(this).find(".kpi-valor").text();
        $("#visor-detalle").hide().html("<strong>Métrica fijada:</strong> " + titulo + " (" + valor + ")").fadeIn(250);
    });

    // 3. NAVEGACIÓN ENTRE PESTAÑAS CON EFECTO JQUERY fadeIn()
    $(".tab-btn").on("click", function () {
        // Quitar clase activa de todos los botones y ponerla al seleccionado
        $(".tab-btn").removeClass("activo");
        $(this).addClass("activo");

        // Ocultar todos los paneles y mostrar el elegido con animación fadeIn
        let vistaDestino = $(this).data("vista");
        $(".modulo-panel").hide();
        $("#" + vistaDestino).fadeIn(350);
    });

    // 4. INTERACCIÓN CON EL GRÁFICO DE VENTAS (hover y click)
    $(".barra-item").hover(function () {
        let dia = $(this).data("dia");
        let monto = $(this).data("monto");
        let pedidos = $(this).data("pedidos");
        $("#visor-detalle").html("<strong>Vista previa (" + dia + "):</strong> Ingresos por " + monto + " (" + pedidos + ").");
    });

    $(".barra-item").on("click", function () {
        $(".barra-item").removeClass("seleccionada");
        $(this).addClass("seleccionada");

        let dia = $(this).data("dia");
        let monto = $(this).data("monto");
        let pedidos = $(this).data("pedidos");
        $("#visor-detalle").hide().html("<strong>Día seleccionado:</strong> " + dia + " — Total facturado: " + monto + " en " + pedidos + ".").fadeIn(250);
    });

    // 5. EVENTOS DE TECLADO: keydown y keyup en el campo de meta mensual
    $("#input-meta").on("keydown", function (evento) {
        $("#estado-tecla").text("Tecla presionada: " + evento.key);

        // Si el usuario presiona Enter (código 13 o 'Enter'), actualiza la tarjeta de Ventas
        if (evento.key === "Enter") {
            let nuevaMeta = $(this).val().trim();
            if (nuevaMeta !== "") {
                $("#kpi-ventas").hide().text(nuevaMeta).fadeIn(300);
                $("#visor-detalle").hide().html("<strong>Meta actualizada:</strong> El objetivo de ventas se actualizó a " + nuevaMeta).fadeIn(300);
                $(this).val("");
            }
        }
    });

    // 6. EVENTO DE TECLADO: keyup para filtrar la tabla de inventario en tiempo real
    $("#buscador-inventario").on("keyup", function () {
        let textoBusqueda = $(this).val().toLowerCase();

        $("#tabla-productos tbody tr").filter(function () {
            // Muestra solo las filas que coincidan con lo escrito
            $(this).toggle($(this).text().toLowerCase().indexOf(textoBusqueda) > -1);
        });
    });

    // 7. BOTÓN DE ACTUALIZACIÓN DE EMPLEADOS CON EFECTO fadeIn()
    $("#btn-simular-datos").on("click", function () {
        $("#lista-empleados").hide().fadeIn(500);
        $("#visor-detalle").hide().html("<strong>Sincronización completada:</strong> Indicadores de rendimiento actualizados.").fadeIn(250);
    });

});
