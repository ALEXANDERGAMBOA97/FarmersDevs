package co.farmersdevs.producto;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ProductoService {
    private final ProductoRepository repository;
    public ProductoService(ProductoRepository repository) { this.repository = repository; }

    // Normaliza los textos antes de persistir el producto validado.
    @Transactional
    public Producto guardarProducto(Producto producto) {
        producto.setNombre(producto.getNombre().trim());
        producto.setCategoria(producto.getCategoria().trim());
        producto.setCiudad(producto.getCiudad().trim());
        return repository.save(producto);
    }

    @Transactional(readOnly = true)
    public List<Producto> listarProductos() { return repository.findAll(); }
}
