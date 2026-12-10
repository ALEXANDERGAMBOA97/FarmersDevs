package co.farmersdevs.mobile;

import android.app.Activity;
import android.os.Bundle;
import android.widget.*;
import retrofit2.*;
import retrofit2.converter.gson.GsonConverterFactory;
import java.util.List;

public class ProductosActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        Button consultar = new Button(this);
        consultar.setText("Consultar productos");
        TextView resultado = new TextView(this);
        panel.addView(consultar);
        panel.addView(resultado);
        setContentView(panel);

        // 10.0.2.2 conecta el emulador Android con el equipo anfitrión.
        ProductoApi api = new Retrofit.Builder().baseUrl("http://10.0.2.2:8080/")
                .addConverterFactory(GsonConverterFactory.create()).build().create(ProductoApi.class);
        consultar.setOnClickListener(view -> api.listarProductos().enqueue(new Callback<List<Producto>>() {
            @Override public void onResponse(Call<List<Producto>> call, Response<List<Producto>> response) {
                if (!response.isSuccessful() || response.body() == null) {
                    resultado.setText("Error HTTP " + response.code());
                    return;
                }
                StringBuilder texto = new StringBuilder();
                for (Producto producto : response.body()) texto.append(producto.nombre).append(" - $").append(producto.precio).append("\n");
                resultado.setText(texto.length() == 0 ? "No hay productos registrados." : texto.toString());
            }
            @Override public void onFailure(Call<List<Producto>> call, Throwable error) {
                resultado.setText("No se pudo conectar: " + error.getMessage());
            }
        }));
    }
}
