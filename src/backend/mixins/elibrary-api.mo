import ELibraryLib "../lib/elibrary";
import List "mo:core/List";

mixin (
  elibraryResources : List.List<ELibraryLib.ELibraryResource>,
  elibraryCounter : List.List<Nat>,
  elibraryPortal : List.List<ELibraryLib.ELibraryPortal>
) {
  public query func listELibraryResources() : async [ELibraryLib.ELibraryResource] {
    ELibraryLib.listResources(elibraryResources);
  };

  public func addELibraryResource(nameEn : Text, nameHi : Text, namePa : Text, url : Text, descriptionEn : Text, descriptionHi : Text, descriptionPa : Text) : async ELibraryLib.ELibraryResource {
    ELibraryLib.addResource(elibraryResources, elibraryCounter, nameEn, nameHi, namePa, url, descriptionEn, descriptionHi, descriptionPa);
  };

  public func updateELibraryResource(id : Nat, nameEn : Text, nameHi : Text, namePa : Text, url : Text, descriptionEn : Text, descriptionHi : Text, descriptionPa : Text, enabled : Bool) : async Bool {
    ELibraryLib.updateResource(elibraryResources, id, nameEn, nameHi, namePa, url, descriptionEn, descriptionHi, descriptionPa, enabled);
  };

  public func deleteELibraryResource(id : Nat) : async Bool {
    ELibraryLib.deleteResource(elibraryResources, id);
  };

  public query func getELibraryPortal() : async { name : Text; url : Text } {
    ELibraryLib.getPortal(elibraryPortal);
  };

  public func updateELibraryPortal(name : Text, url : Text) : async Bool {
    ELibraryLib.updatePortal(elibraryPortal, name, url);
  };
};
