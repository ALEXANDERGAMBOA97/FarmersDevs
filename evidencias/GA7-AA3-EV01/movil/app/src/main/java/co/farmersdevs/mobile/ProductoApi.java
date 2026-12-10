package co.farmersdevs.mobile;

import retrofit2.Call;
import retrofit2.http.GET;
import java.util.List;

// Contrato HTTP para leer el catálogo desde Android.
public interface ProductoApi {
    @GET("api/productos")
    Call<List<Producto>> listarProductos();
}
