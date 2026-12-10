package co.farmersdevs.producto;

import org.springframework.data.jpa.repository.JpaRepository;

// Spring Data genera las operaciones de acceso a la tabla producto.
public interface ProductoRepository extends JpaRepository<Producto, Long> {
}
