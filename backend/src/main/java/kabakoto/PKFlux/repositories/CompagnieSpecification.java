//package kabakoto.PKFlux.repositories;
//
//import kabakoto.PKFlux.entities.Compagnie;
//import org.springframework.data.jpa.domain.Specification;
//import jakarta.persistence.criteria.Predicate;
//
//public class CompagnieSpecification {
//    public static Specification<Compagnie> searchText(String text) {
//        return (root, query, cb) -> {
//            if (text == null || text.trim().isEmpty()) return cb.conjunction();
//            String like = "%" + text.toLowerCase() + "%";
//            Predicate p1 = cb.like(cb.lower(root.get("nomCompagnie")), like);
//            Predicate p2 = cb.like(cb.lower(root.get("sigleCompagnie")), like);
//            Predicate p3 = cb.like(cb.lower(root.get("nationaliteCompagnie")), like);
//            Predicate p4 = cb.like(cb.lower(root.get("descCompagnie")), like);
//            return cb.or(p1, p2, p3, p4);
//        };
//    }
//}
//
