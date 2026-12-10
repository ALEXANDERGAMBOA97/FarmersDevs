package co.farmersdevs.desktop;

import javafx.application.Application;
import javafx.application.Platform;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class InventarioApp extends Application {
    private final HttpClient client = HttpClient.newHttpClient();

    @Override
    public void start(Stage stage) {
        TextArea resultado = new TextArea();
        resultado.setEditable(false);
        Button consultar = new Button("Consultar productos");
        // Consulta el servicio sin bloquear la ventana de JavaFX.
        consultar.setOnAction(event -> {
            HttpRequest solicitud = HttpRequest.newBuilder(URI.create("http://localhost:8080/api/productos")).GET().build();
            client.sendAsync(solicitud, HttpResponse.BodyHandlers.ofString())
                .thenAccept(respuesta -> Platform.runLater(() -> resultado.setText("HTTP " + respuesta.statusCode() + "\n" + respuesta.body())))
                .exceptionally(error -> { Platform.runLater(() -> resultado.setText("No se pudo conectar al servicio: " + error.getMessage())); return null; });
        });
        stage.setTitle("FarmersDevs - Catalogo de escritorio");
        stage.setScene(new Scene(new VBox(12, new Label("Catalogo de productos"), consultar, resultado), 600, 400));
        stage.show();
    }
    public static void main(String[] args) { launch(args); }
}
