package co.farmersdevs.producto;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoWebController {
    private final ProductoService service;
    public ProductoWebController(ProductoService service) { this.service = service; }

    // Comparte el catálogo con las interfaces de escritorio y móvil.
    @GetMapping
    public List<Producto> listarProductos() { return service.listarProductos(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Producto guardarProducto(@Valid @RequestBody Producto producto) {
        return service.guardarProducto(producto);
    }
}
