import HomeworkLib "../lib/homework";
import List "mo:core/List";

mixin (
  homeworkItems : List.List<HomeworkLib.HomeworkItem>,
  homeworkCounter : List.List<Nat>
) {
  public query func listHomework() : async [HomeworkLib.HomeworkItem] {
    HomeworkLib.listHomework(homeworkItems);
  };

  public query func listHomeworkByClass(className : Text) : async [HomeworkLib.HomeworkItem] {
    HomeworkLib.listHomeworkByClass(homeworkItems, className);
  };

  public query func getHomeworkItem(id : Nat) : async ?HomeworkLib.HomeworkItem {
    HomeworkLib.getHomeworkItem(homeworkItems, id);
  };

  public func addHomeworkItem(
    className : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    dateAssigned : Text,
    dueDate : Text,
  ) : async HomeworkLib.HomeworkItem {
    let nextId = switch (homeworkCounter.first()) { case (?n) n; case null 1 };
    let added = HomeworkLib.addHomeworkItem(homeworkItems, nextId, className, subjectEn, subjectHi, subjectPa, titleEn, titleHi, titlePa, descriptionEn, descriptionHi, descriptionPa, dateAssigned, dueDate);
    homeworkCounter.clear();
    homeworkCounter.add(nextId + 1);
    added;
  };

  public func updateHomeworkItem(
    id : Nat,
    className : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    dateAssigned : Text,
    dueDate : Text,
  ) : async Bool {
    HomeworkLib.updateHomeworkItem(homeworkItems, id, className, subjectEn, subjectHi, subjectPa, titleEn, titleHi, titlePa, descriptionEn, descriptionHi, descriptionPa, dateAssigned, dueDate);
  };

  public func deleteHomeworkItem(id : Nat) : async Bool {
    HomeworkLib.deleteHomeworkItem(homeworkItems, id);
  };
};
