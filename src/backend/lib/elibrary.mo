import ELibraryTypes "../types/elibrary";
import List "mo:core/List";

module {
  public type ELibraryResource = ELibraryTypes.ELibraryResource;
  public type ELibraryPortal = ELibraryTypes.ELibraryPortal;

  public func listResources(resources : List.List<ELibraryResource>) : [ELibraryResource] {
    resources.toArray();
  };

  public func addResource(resources : List.List<ELibraryResource>, counter : List.List<Nat>, nameEn : Text, nameHi : Text, namePa : Text, url : Text, descriptionEn : Text, descriptionHi : Text, descriptionPa : Text) : ELibraryResource {
    let id = switch (counter.first()) {
      case (?n) n;
      case null 1;
    };
    let resource : ELibraryResource = { id; nameEn; nameHi; namePa; url; descriptionEn; descriptionHi; descriptionPa; enabled = true };
    resources.add(resource);
    counter.clear();
    counter.add(id + 1);
    resource;
  };

  public func updateResource(resources : List.List<ELibraryResource>, id : Nat, nameEn : Text, nameHi : Text, namePa : Text, url : Text, descriptionEn : Text, descriptionHi : Text, descriptionPa : Text, enabled : Bool) : Bool {
    var found = false;
    resources.mapInPlace(
      func(r) {
        if (r.id == id) {
          found := true;
          { r with nameEn; nameHi; namePa; url; descriptionEn; descriptionHi; descriptionPa; enabled };
        } else {
          r;
        };
      }
    );
    found;
  };

  public func deleteResource(resources : List.List<ELibraryResource>, id : Nat) : Bool {
    let sizeBefore = resources.size();
    resources.retain(func(r) { r.id != id });
    resources.size() < sizeBefore;
  };

  public func getPortal(portalStore : List.List<ELibraryPortal>) : { name : Text; url : Text } {
    switch (portalStore.first()) {
      case (?p) ({ name = p.name; url = p.url });
      case null ({ name = "E-Library Portal"; url = "" });
    };
  };

  public func updatePortal(portalStore : List.List<ELibraryPortal>, name : Text, url : Text) : Bool {
    switch (portalStore.first()) {
      case (?p) {
        p.name := name;
        p.url := url;
        true;
      };
      case null {
        portalStore.add({ var name; var url });
        true;
      };
    };
  };

  public func defaultResources() : [ELibraryResource] {
    [];
  };

  public func defaultPortal() : ELibraryPortal {
    { var name = "E-Library Portal"; var url = "" };
  };
};
