import EventsLib "../lib/events";
import List "mo:core/List";

mixin (
  events : List.List<EventsLib.Event>,
  eventsCounter : List.List<Nat>
) {
  public query func listEvents() : async [EventsLib.Event] {
    EventsLib.listEvents(events);
  };

  public query func getEvent(id : Nat) : async ?EventsLib.Event {
    EventsLib.getEvent(events, id);
  };

  public func addEvent(
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    status : Text,
    imageUrl : ?Text,
  ) : async EventsLib.Event {
    let nextId = switch (eventsCounter.first()) { case (?n) n; case null 1 };
    let added = EventsLib.addEvent(events, nextId, titleEn, titleHi, titlePa, descriptionEn, descriptionHi, descriptionPa, date, status, imageUrl);
    eventsCounter.clear();
    eventsCounter.add(nextId + 1);
    added;
  };

  public func updateEvent(
    id : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    status : Text,
    imageUrl : ?Text,
  ) : async Bool {
    EventsLib.updateEvent(events, id, titleEn, titleHi, titlePa, descriptionEn, descriptionHi, descriptionPa, date, status, imageUrl);
  };

  public func deleteEvent(id : Nat) : async Bool {
    EventsLib.deleteEvent(events, id);
  };
};
