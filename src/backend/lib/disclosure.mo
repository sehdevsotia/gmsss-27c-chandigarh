import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type DisclosureDoc = QuickLinksTypes.DisclosureDoc;

  public func listDisclosureDocs(docs : List.List<DisclosureDoc>) : [DisclosureDoc] {
    docs.toArray();
  };

  public func updateDisclosureDoc(docs : List.List<DisclosureDoc>, id : Nat, docLabelEn : Text, docLabelHi : Text, docLabelPa : Text, pdfUrl : Text) : Bool {
    var found = false;
    docs.mapInPlace(
      func(d) {
        if (d.id == id) {
          found := true;
          { d with docLabelEn; docLabelHi; docLabelPa; pdfUrl };
        } else {
          d;
        };
      }
    );
    found;
  };

  public func sampleDisclosureDocs() : [DisclosureDoc] {
    [
      { id = 1;  docLabelEn = "School Basic Details";             docLabelHi = "विद्यालय की मूल जानकारी";              docLabelPa = "ਸਕੂਲ ਦੀ ਮੁੱਢਲੀ ਜਾਣਕਾਰੀ";           pdfUrl = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing"; order = 1  },
      { id = 2;  docLabelEn = "Documents & Information";          docLabelHi = "दस्तावेज़ और सूचना";                   docLabelPa = "ਦਸਤਾਵੇਜ਼ ਅਤੇ ਜਾਣਕਾਰੀ";               pdfUrl = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing"; order = 2  },
      { id = 3;  docLabelEn = "Result & Academics";               docLabelHi = "परिणाम और शैक्षणिक";                  docLabelPa = "ਨਤੀਜੇ ਅਤੇ ਅਕਾਦਮਿਕ";                 pdfUrl = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing"; order = 3  },
      { id = 4;  docLabelEn = "Staff Details";                    docLabelHi = "स्टाफ विवरण";                          docLabelPa = "ਸਟਾਫ਼ ਵੇਰਵਾ";                       pdfUrl = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing"; order = 4  },
      { id = 5;  docLabelEn = "School Infrastructure";            docLabelHi = "विद्यालय का बुनियादी ढांचा";           docLabelPa = "ਸਕੂਲ ਦਾ ਬੁਨਿਆਦੀ ਢਾਂਚਾ";            pdfUrl = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing"; order = 5  },
      { id = 6;  docLabelEn = "Fee Structure";                    docLabelHi = "शुल्क संरचना";                         docLabelPa = "ਫੀਸ ਢਾਂਚਾ";                        pdfUrl = ""; order = 6  },
      { id = 7;  docLabelEn = "Financial Statements";             docLabelHi = "वित्तीय विवरण";                        docLabelPa = "ਵਿੱਤੀ ਬਿਆਨ";                       pdfUrl = ""; order = 7  },
      { id = 8;  docLabelEn = "Annual Reports";                   docLabelHi = "वार्षिक रिपोर्ट";                      docLabelPa = "ਸਾਲਾਨਾ ਰਿਪੋਰਟਾਂ";                  pdfUrl = ""; order = 8  },
      { id = 9;  docLabelEn = "School Safety Certificate";        docLabelHi = "विद्यालय सुरक्षा प्रमाणपत्र";          docLabelPa = "ਸਕੂਲ ਸੁਰੱਖਿਆ ਸਰਟੀਫਿਕੇਟ";           pdfUrl = ""; order = 9  },
      { id = 10; docLabelEn = "Fire Safety Certificate";          docLabelHi = "अग्नि सुरक्षा प्रमाणपत्र";             docLabelPa = "ਅੱਗ ਸੁਰੱਖਿਆ ਸਰਟੀਫਿਕੇਟ";            pdfUrl = ""; order = 10 },
      { id = 11; docLabelEn = "Water Testing Report";             docLabelHi = "जल परीक्षण रिपोर्ट";                   docLabelPa = "ਪਾਣੀ ਜਾਂਚ ਰਿਪੋਰਟ";                 pdfUrl = ""; order = 11 },
      { id = 12; docLabelEn = "CBSE Affiliation Certificate";     docLabelHi = "CBSE संबद्धता प्रमाणपत्र";             docLabelPa = "CBSE ਮਾਨਤਾ ਸਰਟੀਫਿਕੇਟ";            pdfUrl = ""; order = 12 },
      { id = 13; docLabelEn = "Land Certificate";                 docLabelHi = "भूमि प्रमाणपत्र";                      docLabelPa = "ਜ਼ਮੀਨ ਸਰਟੀਫਿਕੇਟ";                  pdfUrl = ""; order = 13 },
      { id = 14; docLabelEn = "Building Safety Certificate";      docLabelHi = "भवन सुरक्षा प्रमाणपत्र";               docLabelPa = "ਇਮਾਰਤ ਸੁਰੱਖਿਆ ਸਰਟੀਫਿਕੇਟ";          pdfUrl = ""; order = 14 },
      { id = 15; docLabelEn = "Parent-Teacher Committee Minutes"; docLabelHi = "अभिभावक-शिक्षक समिति के कार्यवृत्त";  docLabelPa = "ਮਾਤਾ-ਪਿਤਾ-ਅਧਿਆਪਕ ਕਮੇਟੀ ਮਿੰਟਸ";  pdfUrl = ""; order = 15 },
    ];
  };
};
