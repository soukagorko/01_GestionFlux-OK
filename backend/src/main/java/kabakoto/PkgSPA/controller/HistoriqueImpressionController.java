package kabakoto.PkgSPA.controller;

import com.lowagie.text.PageSize;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.lowagie.text.Document;

import jakarta.servlet.http.HttpServletResponse;
import kabakoto.PkgSPA.entities.HistoriqueImpression;
import kabakoto.PkgSPA.entities.Personnel;
import kabakoto.PkgSPA.repositories.HistoriqueImpressionRepository;
import kabakoto.PkgSPA.repositories.ImpressionStat;
import kabakoto.PkgSPA.repositories.PersonnelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.stream.Stream;

@RestController
@RequestMapping("/api/historique-impressions")
@CrossOrigin(origins = "*")
public class HistoriqueImpressionController {

    @Autowired
    private HistoriqueImpressionRepository repository;

    @Autowired
    private PersonnelRepository personnelRepository;

    @PostMapping
    public void save(
            @RequestParam Long personnelId,
            @RequestParam String typeImpression,
            @RequestParam String page,
            Authentication authentication
    ) {
        Personnel p = personnelRepository.findById(personnelId)
                .orElseThrow();

        HistoriqueImpression h = new HistoriqueImpression();
        h.setPersonnel(p);
        h.setTypeImpression(typeImpression);
        h.setPage(page);
        h.setDateImpression(new Date());

        h.setUsername(authentication.getName());
        h.setRole(
                authentication.getAuthorities()
                        .iterator().next().getAuthority()
        );

        repository.save(h);
    }

    @GetMapping("/personnel/{id}")
    public List<HistoriqueImpression> getByPersonnel(@PathVariable Long id) {
        return repository.findByPersonnelId(id);
    }

    //
//    @GetMapping("/export/pdf")
//    public void exportPdf(HttpServletResponse response) throws Exception {
//
//        List<HistoriqueImpression> list = repository.findAll();
//
//        Document doc = new Document(PageSize.A4.rotate());
//        response.setContentType("application/pdf");
//        response.setHeader(
//                "Content-Disposition",
//                "attachment; filename=historique_impressions.pdf"
//        );
//
//        PdfWriter.getInstance(doc, response.getOutputStream());
//        doc.open();
//
//        PdfPTable table = new PdfPTable(6);
//        table.setWidthPercentage(100);
//
//        Stream.of("Date", "User", "Role", "Type", "Personnel", "Page")
//                .forEach(col -> table.addCell(new PdfPCell(new Phrase(col))));
//
//        for (HistoriqueImpression h : list) {
//            table.addCell(h.getDateImpression().toString());
//            table.addCell(h.getUsername());
//            table.addCell(h.getRole());
//            table.addCell(h.getTypeImpression());
//            table.addCell(
//                    h.getPersonnel().getPrenomPersonnel() + " " +
//                            h.getPersonnel().getNomPersonnel()
//            );
//            table.addCell(h.getPage());
//        }
//
//        doc.add(table);
//        doc.close();
//    }

    @GetMapping("/export/pdf")
    public void exportPdf(HttpServletResponse response) throws Exception {

        List<HistoriqueImpression> list = repository.findAll();

        response.setContentType("application/pdf");
        response.setHeader(
                "Content-Disposition",
                "attachment; filename=historique_impressions.pdf"
        );

        // ✅ BON Document (OpenPDF)
        Document document = new Document(PageSize.A4.rotate());
        PdfWriter.getInstance(document, response.getOutputStream());

        document.open();

        PdfPTable table = new PdfPTable(6);
        table.setWidthPercentage(100);

        // Header
        table.addCell(new PdfPCell(new Phrase("Date")));
        table.addCell(new PdfPCell(new Phrase("Utilisateur")));
        table.addCell(new PdfPCell(new Phrase("Rôle")));
        table.addCell(new PdfPCell(new Phrase("Type Impression")));
        table.addCell(new PdfPCell(new Phrase("Personnel")));
        table.addCell(new PdfPCell(new Phrase("Page")));

        // Data
        for (HistoriqueImpression h : list) {
            table.addCell(h.getDateImpression().toString());
            table.addCell(h.getUsername());
            table.addCell(h.getRole());
            table.addCell(h.getTypeImpression());
            table.addCell(
                    h.getPersonnel().getPrenomPersonnel() + " " +
                            h.getPersonnel().getNomPersonnel()
            );
            table.addCell(h.getPage());
        }

        document.add(table);
        document.close();
    }


    //
    @GetMapping("/stats/type")
    public List<ImpressionStat> statsByType() {
        return repository.countByType();
    }


}

