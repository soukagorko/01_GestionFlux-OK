package kabakoto.PKFlux.services;

import kabakoto.PKFlux.dto.FluxExportDto;
import kabakoto.PKFlux.entities.Flux;
import kabakoto.PKFlux.repositories.FluxRepository;
import org.apache.poi.ss.usermodel.Row;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.stream.Stream;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;

@Service
public class FluxExportService {

    private final FluxRepository fluxRepository;

    public FluxExportService(FluxRepository fluxRepository) {
        this.fluxRepository = fluxRepository;
    }

    public List<FluxExportDto> getFluxForExport() {
        return fluxRepository.findAllWithVol()
                .stream()
                .map(this::toDto)
                .toList();
    }

    private FluxExportDto toDto(Flux flux) {
        FluxExportDto dto = new FluxExportDto();
        dto.setDateFlux(flux.getDateFlux());
        dto.setCodeVol(flux.getVol().getCodeVol());   // 🔥 POINT CLÉ
        dto.setZone(flux.getZone());
        dto.setPeriode(flux.getPeriode());
        dto.setNbrePaxSn(flux.getNbrePaxSn());
        dto.setNbrePaxAutre(flux.getNbrePaxAutre());
        return dto;
    }

    /* =========================

    /* =========================
EXPORT CSV
========================= */
    public byte[] exportCsv() {


        List<FluxExportDto> data = getFluxForExport();


        StringBuilder sb = new StringBuilder();
        sb.append("Date;Code Vol;Zone;Période;Pax SN;Pax Autre\n");


        for (FluxExportDto f : data) {
            sb.append(f.getDateFlux()).append(";")
                    .append(f.getCodeVol()).append(";")
                    .append(f.getZone()).append(";")
                    .append(f.getPeriode()).append(";")
                    .append(f.getNbrePaxSn()).append(";")
                    .append(f.getNbrePaxAutre()).append("\n");
        }


        return sb.toString().getBytes(StandardCharsets.UTF_8);
    }

/* =========================
EXPORT EXCEL
========================= */
    public byte[] exportExcel() throws IOException {
        List<FluxExportDto> data = getFluxForExport();
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Flux");
        String[] headers = {
                "Date", "Code Vol", "Zone",
                "Période", "Pax SN", "Pax Autre"
        };
        Row headerRow = sheet.createRow(0);
        for (int i = 0; i < headers.length; i++) {
            headerRow.createCell(i).setCellValue(headers[i]);
        }


        int rowIndex = 1;
        for (FluxExportDto f : data) {
            Row row = sheet.createRow(rowIndex++);
            row.createCell(0).setCellValue(f.getDateFlux().toString());
            row.createCell(1).setCellValue(f.getCodeVol()); // 🔥
            row.createCell(2).setCellValue(f.getZone());
            row.createCell(3).setCellValue(f.getPeriode());
            row.createCell(4).setCellValue(f.getNbrePaxSn());
            row.createCell(5).setCellValue(f.getNbrePaxAutre());
        }


        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();


        return out.toByteArray();
    }


    /* =========================
    EXPORT PDF
    ========================= */
    public byte[] exportPdf() throws Exception {
        List<FluxExportDto> data = getFluxForExport();
        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PdfWriter.getInstance(document, out);
        document.open();
        PdfPTable table = new PdfPTable(6);
        table.setWidthPercentage(100);
        Stream.of(
                "Date", "Code Vol", "Zone",
                "Période", "Pax SN", "Pax Autre"
        ).forEach(h -> table.addCell(new PdfPCell(new Phrase(h))));
        for (FluxExportDto f : data) {
            table.addCell(f.getDateFlux().toString());
            table.addCell(f.getCodeVol()); // 🔥
            table.addCell(f.getZone());
            table.addCell(f.getPeriode());
            table.addCell(f.getNbrePaxSn().toString());
            table.addCell(f.getNbrePaxAutre().toString());
        }
        document.add(table);
        document.close();
        return out.toByteArray();
    }
}
