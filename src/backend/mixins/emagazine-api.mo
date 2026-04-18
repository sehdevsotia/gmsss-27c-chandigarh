import EMagazineLib "../lib/emagazine";
import List "mo:core/List";

mixin (
  magazineVolumes : List.List<EMagazineLib.MagazineVolume>,
  magazineCounter : List.List<Nat>
) {
  public query func listMagazineVolumes() : async [EMagazineLib.MagazineVolume] {
    EMagazineLib.listVolumes(magazineVolumes);
  };

  public func addMagazineVolume(titleEn : Text, titleHi : Text, titlePa : Text, url : Text) : async EMagazineLib.MagazineVolume {
    EMagazineLib.addVolume(magazineVolumes, magazineCounter, titleEn, titleHi, titlePa, url);
  };

  public func updateMagazineVolume(id : Nat, titleEn : Text, titleHi : Text, titlePa : Text, url : Text, enabled : Bool) : async Bool {
    EMagazineLib.updateVolume(magazineVolumes, id, titleEn, titleHi, titlePa, url, enabled);
  };

  public func deleteMagazineVolume(id : Nat) : async Bool {
    EMagazineLib.deleteVolume(magazineVolumes, id);
  };
};
