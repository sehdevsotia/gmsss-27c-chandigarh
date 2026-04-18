import ClubsLib "../lib/clubs";
import List "mo:core/List";

mixin (
  clubs : List.List<ClubsLib.Club>,
  clubsCounter : List.List<Nat>
) {
  public query func listClubs() : async [ClubsLib.Club] {
    ClubsLib.listClubs(clubs);
  };

  public func addClub(
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    photo1Url : Text,
    photo2Url : Text,
    order : Nat,
  ) : async ClubsLib.Club {
    let nextId = switch (clubsCounter.first()) { case (?n) n; case null 1 };
    let added = ClubsLib.addClub(clubs, nextId, nameEn, nameHi, namePa, descriptionEn, descriptionHi, descriptionPa, photo1Url, photo2Url, order);
    clubsCounter.clear();
    clubsCounter.add(nextId + 1);
    added;
  };

  public func updateClub(
    id : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    photo1Url : Text,
    photo2Url : Text,
    order : Nat,
  ) : async Bool {
    ClubsLib.updateClub(clubs, id, nameEn, nameHi, namePa, descriptionEn, descriptionHi, descriptionPa, photo1Url, photo2Url, order);
  };

  public func deleteClub(id : Nat) : async Bool {
    ClubsLib.deleteClub(clubs, id);
  };
};
