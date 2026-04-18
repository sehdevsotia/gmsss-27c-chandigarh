import CbseTypes "../types/cbse";
import List "mo:core/List";

module {
  public type CbseLink = CbseTypes.CbseLink;

  public func listLinks(links : List.List<CbseLink>) : [CbseLink] {
    links.toArray();
  };

  public func getCbseLink(links : List.List<CbseLink>, id : Nat) : ?CbseLink {
    links.find(func(l) { l.id == id });
  };

  public func addCbseLink(links : List.List<CbseLink>, nextId : Nat, link : CbseLink) : CbseLink {
    let newLink : CbseLink = { link with id = nextId };
    links.add(newLink);
    newLink;
  };

  public func updateCbseLink(links : List.List<CbseLink>, updated : CbseLink) : Bool {
    var found = false;
    links.mapInPlace(
      func(l) {
        if (l.id == updated.id) {
          found := true;
          updated;
        } else {
          l;
        };
      }
    );
    found;
  };

  public func deleteCbseLink(links : List.List<CbseLink>, id : Nat) : Bool {
    let sizeBefore = links.size();
    let filtered = links.filter(func(l) { l.id != id });
    links.clear();
    links.append(filtered);
    links.size() < sizeBefore;
  };

  public func sampleCbseLinks() : [CbseLink] {
    [
      {
        id = 1;
        title = "CBSE Official Website";
        url = "https://cbse.gov.in";
        description = "Official website of the Central Board of Secondary Education. Find notifications, circulars, date sheets, and all official information.";
        order = 1;
      },
      {
        id = 2;
        title = "CBSE Results";
        url = "https://cbseresults.nic.in";
        description = "Official portal for CBSE Board Examination results for Class X and Class XII. Check your results and download mark sheets.";
        order = 2;
      },
      {
        id = 3;
        title = "CBSE Academic Website";
        url = "https://cbseacademic.nic.in";
        description = "CBSE academic resources including curriculum, syllabus, sample papers, and study materials for all classes.";
        order = 3;
      },
      {
        id = 4;
        title = "DigiLocker";
        url = "https://digilocker.gov.in";
        description = "Digital locker service by Government of India. Access and store your CBSE certificates, mark sheets, and other important documents digitally.";
        order = 4;
      },
      {
        id = 5;
        title = "NCERT Official Website";
        url = "https://ncert.nic.in";
        description = "National Council of Educational Research and Training. Download NCERT textbooks, solutions, and other educational resources for free.";
        order = 5;
      },
      {
        id = 6;
        title = "CBSE Student Portal";
        url = "https://cbsepratibha.nic.in";
        description = "CBSE Pratibha - Student achievement tracking portal. Check scholarships, merit certificates, and academic recognition programs.";
        order = 6;
      },
      {
        id = 7;
        title = "National Scholarship Portal";
        url = "https://scholarships.gov.in";
        description = "Central portal for all government scholarship schemes. Apply for pre-matric and post-matric scholarships, merit scholarships, and more.";
        order = 7;
      },
      {
        id = 8;
        title = "UDISE Plus";
        url = "https://udiseplus.gov.in";
        description = "Unified District Information System for Education Plus. Access school data, enrollment statistics, and education system information.";
        order = 8;
      },
    ];
  };
};
