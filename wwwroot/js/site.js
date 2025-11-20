
import java.io.FileWriter;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class LogService {

    private static final String ARQUIVO = "logs.csv";
    private static final DateTimeFormatter DATA_FORMATO =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

   
    public static void registrar(String usuario, String acao, String descricao, String ip) {

        String dataHora = LocalDateTime.now().format(DATA_FORMATO);

        String linha = String.format(
                "%s,%s,%s,\"%s\",%s%n",
                dataHora, usuario, acao, descricao, ip
        );

        try (FileWriter writer = new FileWriter(ARQUIVO, true)) {
            writer.write(linha);
        } catch (IOException e) {
            // Em um sistema real, idealmente enviar para outro destino de log ou alerta
            e.printStackTrace();
        }
    }
}
