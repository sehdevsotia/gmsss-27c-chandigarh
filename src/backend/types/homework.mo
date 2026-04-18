import Common "common";

module {
  public type HomeworkItem = {
    id : Common.Id;
    className : Text; // e.g. "Balvatika", "Class 5", "Class 12"
    subjectEn : Text;
    subjectHi : Text;
    subjectPa : Text;
    titleEn : Text;
    titleHi : Text;
    titlePa : Text;
    descriptionEn : Text;
    descriptionHi : Text;
    descriptionPa : Text;
    dateAssigned : Common.Timestamp;
    dueDate : Common.Timestamp;
  };
};
