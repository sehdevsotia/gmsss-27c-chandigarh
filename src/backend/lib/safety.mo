import SafetyTypes "../types/safety";
import List "mo:core/List";
import Order "mo:core/Order";

module {
  public type SafetyDocument = SafetyTypes.SafetyDocument;

  public func listSafetyDocs(docs : List.List<SafetyDocument>) : [SafetyDocument] {
    let arr = docs.toArray();
    arr.sort(func(a : SafetyDocument, b : SafetyDocument) : Order.Order {
      if (a.order < b.order) #less
      else if (a.order > b.order) #greater
      else #equal
    });
  };

  public func addSafetyDoc(
    docs : List.List<SafetyDocument>,
    counter : List.List<Nat>,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    url : Text,
    enabled : Bool,
    order : Nat,
    year : Text,
  ) : SafetyDocument {
    let id = switch (counter.first()) {
      case (?n) n;
      case null 1;
    };
    let doc : SafetyDocument = { id; titleEn; titleHi; titlePa; url; enabled; order; year = ?(year) };
    docs.add(doc);
    counter.clear();
    counter.add(id + 1);
    doc;
  };

  public func updateSafetyDoc(
    docs : List.List<SafetyDocument>,
    id : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    url : Text,
    enabled : Bool,
    order : Nat,
    year : Text,
  ) : Bool {
    var found = false;
    docs.mapInPlace(func(d : SafetyDocument) : SafetyDocument {
      if (d.id == id) {
        found := true;
        { d with titleEn; titleHi; titlePa; url; enabled; order; year = ?(year) }
      } else {
        d
      }
    });
    found;
  };

  public func deleteSafetyDoc(docs : List.List<SafetyDocument>, id : Nat) : Bool {
    let sizeBefore = docs.size();
    let filtered = docs.filter(func(d : SafetyDocument) : Bool = d.id != id);
    docs.clear();
    docs.append(filtered);
    docs.size() < sizeBefore;
  };

  public func defaultSafetyDocs() : [SafetyDocument] {
    [
      {
        id = 1;
        titleEn = "Fire Safety Certificate";
        titleHi = "अग्नि सुरक्षा प्रमाणपत्र";
        titlePa = "ਅੱਗ ਸੁਰੱਖਿਆ ਸਰਟੀਫਿਕੇਟ";
        url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing";
        enabled = true;
        order = 1;
        year = ?("2025");
      },
      {
        id = 2;
        titleEn = "Building Safety Certificate";
        titleHi = "भवन सुरक्षा प्रमाणपत्र";
        titlePa = "ਇਮਾਰਤ ਸੁਰੱਖਿਆ ਸਰਟੀਫਿਕੇਟ";
        url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing";
        enabled = true;
        order = 2;
        year = ?("2025");
      },
      {
        id = 3;
        titleEn = "Annual Safety Audit Report";
        titleHi = "वार्षिक सुरक्षा ऑडिट रिपोर्ट";
        titlePa = "ਸਾਲਾਨਾ ਸੁਰੱਖਿਆ ਆਡਿਟ ਰਿਪੋਰਟ";
        url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing";
        enabled = true;
        order = 3;
        year = ?("2025");
      },
    ];
  };
};
