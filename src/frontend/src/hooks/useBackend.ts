import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AlumniRecord,
  CbseLink,
  Club,
  ClusterSchool,
  DisclosureDoc,
  EnrolmentEntry,
  Event,
  FeeEntry,
  GalleryAlbum,
  GalleryPhoto,
  GuideInfo,
  Highlight,
  HomeworkItem,
  MagazineVolume,
  MiscellaneousInfo,
  NewsItem,
  NssInfo,
  PrincipalMessage,
  QuickLinkOrder,
  SafetyDocument,
  SchoolInfo,
  SocialMediaLink,
  StaffMember,
} from "../backend.d.ts";

// Re-export backend types for use in components
export type {
  AlumniRecord,
  Club,
  ClusterSchool,
  DisclosureDoc,
  EnrolmentEntry,
  FeeEntry,
  GuideInfo,
  Highlight,
  MagazineVolume,
  MiscellaneousInfo,
  NssInfo,
  QuickLinkOrder,
  SafetyDocument,
  SocialMediaLink,
};

// ── Local types not yet in backend.d.ts ───────────────────────────────────────
export interface SafetyPledge {
  text: string;
  enabled: boolean;
}

export interface InfraFacility {
  id: bigint;
  title: string;
  description: string;
  category: string;
  photo1Url: string;
  photo2Url: string;
  order: bigint;
}

// ── Local types for E-Library ─────────────────────────────────────────────────
export interface ELibraryResource {
  id: bigint;
  url: string;
  nameEn: string;
  nameHi: string;
  namePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
  enabled: boolean;
}

export interface ELibraryPortal {
  name: string;
  url: string;
}

// Extended actor type for methods not in the generated interface
interface ExtendedActor {
  getSafetyPledge(): Promise<SafetyPledge>;
  updateSafetyPledge(text: string, enabled: boolean): Promise<void>;
  listFacilities(): Promise<InfraFacility[]>;
  addFacility(
    title: string,
    description: string,
    category: string,
    photo1Url: string,
    photo2Url: string,
    order: bigint,
  ): Promise<InfraFacility>;
  updateFacility(
    id: bigint,
    title: string,
    description: string,
    category: string,
    photo1Url: string,
    photo2Url: string,
    order: bigint,
  ): Promise<InfraFacility | null>;
  deleteFacility(id: bigint): Promise<boolean>;
}

function useBackendActor() {
  return useActor(createActor);
}

function extActor(
  actor: ReturnType<typeof useActor>["actor"],
): (ExtendedActor & NonNullable<ReturnType<typeof useActor>["actor"]>) | null {
  if (!actor) return null;
  return actor as unknown as ExtendedActor &
    NonNullable<ReturnType<typeof useActor>["actor"]>;
}

// ── School Info ──────────────────────────────────────────────────────────────

export function useSchoolInfo() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SchoolInfo>({
    queryKey: ["schoolInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getSchoolInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSchoolInfo() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (info: SchoolInfo) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSchoolInfo(
        info.name,
        info.taglineEn,
        info.taglineHi,
        info.taglinePa,
        info.address,
        info.phone,
        info.email,
        info.aboutText,
        info.visionEn,
        info.visionHi,
        info.visionPa,
        info.missionEn,
        info.missionHi,
        info.missionPa,
        info.achievementsEn,
        info.achievementsHi,
        info.achievementsPa,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["schoolInfo"] }),
  });
}

// ── Principal Message ────────────────────────────────────────────────────────

export function usePrincipalMessage() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PrincipalMessage>({
    queryKey: ["principalMessage"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getPrincipalMessage();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdatePrincipalMessage() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (msg: PrincipalMessage) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePrincipalMessage(
        msg.nameEn,
        msg.nameHi,
        msg.namePa,
        msg.designationEn,
        msg.designationHi,
        msg.designationPa,
        msg.messageEn,
        msg.messageHi,
        msg.messagePa,
        msg.photoUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["principalMessage"] }),
  });
}

// ── News ─────────────────────────────────────────────────────────────────────

export function useNews() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<NewsItem[]>({
    queryKey: ["news"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddNews() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: NewsItem) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addNewsItem(
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.isPublished,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["news"] }),
  });
}

export function useUpdateNews() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: NewsItem) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateNewsItem(
        item.id,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.isPublished,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["news"] }),
  });
}

export function useDeleteNews() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteNewsItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["news"] }),
  });
}

// ── Events ───────────────────────────────────────────────────────────────────

export function useEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddEvent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: Event) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addEvent(
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.status,
        item.imageUrl ?? null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useUpdateEvent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: Event) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateEvent(
        item.id,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.status,
        item.imageUrl ?? null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useDeleteEvent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteEvent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

// ── Gallery Albums ────────────────────────────────────────────────────────────

export function useAlbums() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GalleryAlbum[]>({
    queryKey: ["albums"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAlbums();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAlbum() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (album: GalleryAlbum) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addAlbum(
        album.nameEn,
        album.nameHi,
        album.namePa,
        album.descriptionEn,
        album.descriptionHi,
        album.descriptionPa,
        album.coverImageUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["albums"] }),
  });
}

export function useUpdateAlbum() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (album: GalleryAlbum) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateAlbum(
        album.id,
        album.nameEn,
        album.nameHi,
        album.namePa,
        album.descriptionEn,
        album.descriptionHi,
        album.descriptionPa,
        album.coverImageUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["albums"] }),
  });
}

export function useDeleteAlbum() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteAlbum(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["albums"] }),
  });
}

// ── Gallery Photos ────────────────────────────────────────────────────────────

export function usePhotos() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GalleryPhoto[]>({
    queryKey: ["photos"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPhotos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePhotosByAlbum(albumId: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GalleryPhoto[]>({
    queryKey: ["photos", albumId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPhotosByAlbum(albumId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPhoto() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (photo: GalleryPhoto) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPhoto(
        photo.albumId,
        photo.imageUrl,
        photo.captionEn,
        photo.captionHi,
        photo.captionPa,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] }),
  });
}

export function useUpdatePhoto() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (photo: GalleryPhoto) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePhoto(
        photo.id,
        photo.albumId,
        photo.imageUrl,
        photo.captionEn,
        photo.captionHi,
        photo.captionPa,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] }),
  });
}

export function useDeletePhoto() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deletePhoto(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] }),
  });
}

// ── Homework ──────────────────────────────────────────────────────────────────

export function useHomework() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HomeworkItem[]>({
    queryKey: ["homework"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHomework();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useHomeworkByClass(className: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HomeworkItem[]>({
    queryKey: ["homework", className],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHomeworkByClass(className);
    },
    enabled: !!actor && !isFetching && !!className,
  });
}

export function useAddHomework() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: HomeworkItem) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addHomeworkItem(
        item.className,
        item.subjectEn,
        item.subjectHi,
        item.subjectPa,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.dateAssigned,
        item.dueDate,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homework"] }),
  });
}

export function useUpdateHomework() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: HomeworkItem) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHomeworkItem(
        item.id,
        item.className,
        item.subjectEn,
        item.subjectHi,
        item.subjectPa,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.dateAssigned,
        item.dueDate,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homework"] }),
  });
}

export function useDeleteHomework() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteHomeworkItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homework"] }),
  });
}

// ── Staff ─────────────────────────────────────────────────────────────────────

export function useStaff() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<StaffMember[]>({
    queryKey: ["staff"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStaff();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddStaff() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (member: StaffMember) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addStaffMember(
        member.nameEn,
        member.nameHi,
        member.namePa,
        member.designationEn,
        member.designationHi,
        member.designationPa,
        member.subjectEn,
        member.subjectHi,
        member.subjectPa,
        member.photoUrl,
        member.order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

export function useUpdateStaff() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (member: StaffMember) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateStaffMember(
        member.id,
        member.nameEn,
        member.nameHi,
        member.namePa,
        member.designationEn,
        member.designationHi,
        member.designationPa,
        member.subjectEn,
        member.subjectHi,
        member.subjectPa,
        member.photoUrl,
        member.order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

export function useDeleteStaff() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteStaffMember(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

// ── CBSE Links ────────────────────────────────────────────────────────────────

export function useCbseLinks() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<CbseLink[]>({
    queryKey: ["cbseLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCbseLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCbseLink() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (link: CbseLink) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCbseLink(link);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cbseLinks"] }),
  });
}

export function useUpdateCbseLink() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (link: CbseLink) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCbseLink(link);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cbseLinks"] }),
  });
}

export function useDeleteCbseLink() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCbseLink(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cbseLinks"] }),
  });
}

// ── Admin Verify ──────────────────────────────────────────────────────────────

export function useVerifyAdmin() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: ({
      username,
      password,
    }: { username: string; password: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.verifyAdmin(username, password);
    },
  });
}

// ── Magazine Volumes ──────────────────────────────────────────────────────────

export function useMagazineVolumes() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MagazineVolume[]>({
    queryKey: ["magazineVolumes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMagazineVolumes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMagazineVolume() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      titleEn,
      titleHi,
      titlePa,
      url,
    }: { titleEn: string; titleHi: string; titlePa: string; url: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMagazineVolume(titleEn, titleHi, titlePa, url);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["magazineVolumes"] }),
  });
}

export function useUpdateMagazineVolume() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      titleEn,
      titleHi,
      titlePa,
      url,
      enabled,
    }: {
      id: bigint;
      titleEn: string;
      titleHi: string;
      titlePa: string;
      url: string;
      enabled: boolean;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMagazineVolume(
        id,
        titleEn,
        titleHi,
        titlePa,
        url,
        enabled,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["magazineVolumes"] }),
  });
}

export function useDeleteMagazineVolume() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMagazineVolume(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["magazineVolumes"] }),
  });
}

// ── Safety Pledge ─────────────────────────────────────────────────────────────

export function useSafetyPledge() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SafetyPledge>({
    queryKey: ["safetyPledge"],
    queryFn: async () => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.getSafetyPledge();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSafetyPledge() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ text, enabled }: { text: string; enabled: boolean }) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.updateSafetyPledge(text, enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyPledge"] }),
  });
}

// ── Infrastructure Facilities ─────────────────────────────────────────────────

export function useFacilities() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<InfraFacility[]>({
    queryKey: ["facilities"],
    queryFn: async () => {
      const ext = extActor(actor);
      if (!ext) return [];
      return ext.listFacilities();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddFacility() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      description,
      category,
      photo1Url,
      photo2Url,
      order,
    }: {
      title: string;
      description: string;
      category: string;
      photo1Url: string;
      photo2Url: string;
      order: bigint;
    }) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.addFacility(
        title,
        description,
        category,
        photo1Url,
        photo2Url,
        order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] }),
  });
}

export function useUpdateFacility() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      title,
      description,
      category,
      photo1Url,
      photo2Url,
      order,
    }: {
      id: bigint;
      title: string;
      description: string;
      category: string;
      photo1Url: string;
      photo2Url: string;
      order: bigint;
    }) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.updateFacility(
        id,
        title,
        description,
        category,
        photo1Url,
        photo2Url,
        order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] }),
  });
}

export function useDeleteFacility() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.deleteFacility(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] }),
  });
}

// ── Safety Documents ──────────────────────────────────────────────────────────

export function useSafetyDocuments() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SafetyDocument[]>({
    queryKey: ["safetyDocuments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSafetyDocs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSafetyDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      titleEn,
      titleHi,
      titlePa,
      url,
      enabled,
      order,
      year,
    }: {
      titleEn: string;
      titleHi: string;
      titlePa: string;
      url: string;
      enabled: boolean;
      order: bigint;
      year: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addSafetyDoc(
        titleEn,
        titleHi,
        titlePa,
        url,
        enabled,
        order,
        year,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyDocuments"] }),
  });
}

export function useUpdateSafetyDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      titleEn,
      titleHi,
      titlePa,
      url,
      enabled,
      order,
      year,
    }: {
      id: bigint;
      titleEn: string;
      titleHi: string;
      titlePa: string;
      url: string;
      enabled: boolean;
      order: bigint;
      year: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSafetyDoc(
        id,
        titleEn,
        titleHi,
        titlePa,
        url,
        enabled,
        order,
        year,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyDocuments"] }),
  });
}

export function useDeleteSafetyDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSafetyDoc(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyDocuments"] }),
  });
}

// ── Clubs ─────────────────────────────────────────────────────────────────────

export function useClubs() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Club[]>({
    queryKey: ["clubs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClubs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddClub() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (club: Club) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addClub(
        club.nameEn,
        club.nameHi,
        club.namePa,
        club.descriptionEn,
        club.descriptionHi,
        club.descriptionPa,
        club.photo1Url,
        club.photo2Url,
        club.order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] }),
  });
}

export function useUpdateClub() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (club: Club) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClub(
        club.id,
        club.nameEn,
        club.nameHi,
        club.namePa,
        club.descriptionEn,
        club.descriptionHi,
        club.descriptionPa,
        club.photo1Url,
        club.photo2Url,
        club.order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] }),
  });
}

export function useDeleteClub() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClub(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] }),
  });
}

// ── NSS ───────────────────────────────────────────────────────────────────────

export function useNssInfo() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<NssInfo>({
    queryKey: ["nssInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getNssInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateNssInfo() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      descriptionEn,
      descriptionHi,
      descriptionPa,
      photo1Url,
      photo2Url,
    }: {
      descriptionEn: string;
      descriptionHi: string;
      descriptionPa: string;
      photo1Url: string;
      photo2Url: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateNssInfo(
        descriptionEn,
        descriptionHi,
        descriptionPa,
        photo1Url,
        photo2Url,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["nssInfo"] }),
  });
}

// ── Guide / Scouts ────────────────────────────────────────────────────────────

export function useGuideInfo() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<GuideInfo>({
    queryKey: ["guideInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getGuideInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateGuideInfo() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      descriptionEn,
      descriptionHi,
      descriptionPa,
      photo1Url,
      photo2Url,
    }: {
      descriptionEn: string;
      descriptionHi: string;
      descriptionPa: string;
      photo1Url: string;
      photo2Url: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateGuideInfo(
        descriptionEn,
        descriptionHi,
        descriptionPa,
        photo1Url,
        photo2Url,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["guideInfo"] }),
  });
}

// ── Mandatory Disclosure ──────────────────────────────────────────────────────

export function useDisclosureDocs() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<DisclosureDoc[]>({
    queryKey: ["disclosureDocs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDisclosureDocs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateDisclosureDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      docLabelEn,
      docLabelHi,
      docLabelPa,
      pdfUrl,
    }: {
      id: bigint;
      docLabelEn: string;
      docLabelHi: string;
      docLabelPa: string;
      pdfUrl: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateDisclosureDoc(
        id,
        docLabelEn,
        docLabelHi,
        docLabelPa,
        pdfUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["disclosureDocs"] }),
  });
}

// ── Cluster Schools ───────────────────────────────────────────────────────────

export function useClusterSchools() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ClusterSchool[]>({
    queryKey: ["clusterSchools"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClusterSchools();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddClusterSchool() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (school: ClusterSchool) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addClusterSchool(school);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clusterSchools"] }),
  });
}

export function useUpdateClusterSchool() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (school: ClusterSchool) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClusterSchool(school);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clusterSchools"] }),
  });
}

export function useDeleteClusterSchool() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClusterSchool(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clusterSchools"] }),
  });
}

// ── Enrolment ─────────────────────────────────────────────────────────────────

export function useEnrolment() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<EnrolmentEntry[]>({
    queryKey: ["enrolment"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEnrolment();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateEnrolmentEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      className,
      section,
      boys,
      girls,
      total,
    }: {
      id: bigint;
      className: string;
      section: string;
      boys: bigint;
      girls: bigint;
      total: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateEnrolmentEntry(
        id,
        className,
        section,
        boys,
        girls,
        total,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["enrolment"] }),
  });
}

// ── Fee Structure ─────────────────────────────────────────────────────────────

export function useFeeStructure() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<FeeEntry[]>({
    queryKey: ["feeStructure"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeeEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateFeeEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      amount,
      enabled,
    }: {
      id: bigint;
      amount: bigint;
      enabled: boolean;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFeeEntry(id, amount, enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feeStructure"] }),
  });
}

// ── Admin Settings ────────────────────────────────────────────────────────────

export function useChangeAdminPassword() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: ({
      currentPassword,
      newPassword,
      newUsername,
    }: {
      currentPassword: string;
      newPassword: string;
      newUsername: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.changeAdminPassword(
        currentPassword,
        newUsername,
        newPassword,
      );
    },
  });
}

// ── Quick Link Orders ─────────────────────────────────────────────────────────

export function useQuickLinkOrders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<QuickLinkOrder[]>({
    queryKey: ["quickLinkOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuickLinkOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateQuickLinkOrder() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, order }: { id: string; order: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateQuickLinkOrder(id, order);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quickLinkOrders"] }),
  });
}

export function useSetQuickLinkEnabled() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setQuickLinkEnabled(id, enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quickLinkOrders"] }),
  });
}

// ── Miscellaneous ─────────────────────────────────────────────────────────────

export function useMiscellaneous() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MiscellaneousInfo>({
    queryKey: ["miscellaneous"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getMiscellaneous();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateMiscellaneous() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (info: MiscellaneousInfo) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMiscellaneous(
        info.descriptionEn,
        info.descriptionHi,
        info.descriptionPa,
        info.links,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["miscellaneous"] }),
  });
}

// ── E-Library ─────────────────────────────────────────────────────────────────

export function useELibraryResources() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ELibraryResource[]>({
    queryKey: ["eLibraryResources"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.listELibraryResources();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useELibraryPortal() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ELibraryPortal>({
    queryKey: ["eLibraryPortal"],
    queryFn: async () => {
      if (!actor) return { name: "", url: "" };
      try {
        return await actor.getELibraryPortal();
      } catch {
        return { name: "", url: "" };
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddELibraryResource() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      nameEn,
      nameHi,
      namePa,
      url,
      descriptionEn,
      descriptionHi,
      descriptionPa,
    }: {
      nameEn: string;
      nameHi: string;
      namePa: string;
      url: string;
      descriptionEn: string;
      descriptionHi: string;
      descriptionPa: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addELibraryResource(
        nameEn,
        nameHi,
        namePa,
        url,
        descriptionEn,
        descriptionHi,
        descriptionPa,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryResources"] }),
  });
}

export function useUpdateELibraryResource() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      nameEn,
      nameHi,
      namePa,
      url,
      descriptionEn,
      descriptionHi,
      descriptionPa,
      enabled,
    }: {
      id: bigint;
      nameEn: string;
      nameHi: string;
      namePa: string;
      url: string;
      descriptionEn: string;
      descriptionHi: string;
      descriptionPa: string;
      enabled: boolean;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateELibraryResource(
        id,
        nameEn,
        nameHi,
        namePa,
        url,
        descriptionEn,
        descriptionHi,
        descriptionPa,
        enabled,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryResources"] }),
  });
}

export function useDeleteELibraryResource() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteELibraryResource(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryResources"] }),
  });
}

export function useUpdateELibraryPortal() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ name, url }: { name: string; url: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateELibraryPortal(name, url);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryPortal"] }),
  });
}

// ── Social Media Links ────────────────────────────────────────────────────────

export function useSocialMediaLinks() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SocialMediaLink[]>({
    queryKey: ["socialMediaLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSocialMediaLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSocialMediaLinks() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (links: SocialMediaLink[]) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSocialMediaLinks(links);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["socialMediaLinks"] }),
  });
}

// ── School Highlights ──────────────────────────────────────────────────────────

export function useHighlights() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Highlight[]>({
    queryKey: ["highlights"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHighlights();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddHighlight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (highlight: Highlight) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addHighlight(
        highlight.id,
        highlight.icon,
        highlight.titleEn,
        highlight.titleHi,
        highlight.titlePa,
        highlight.valueEn,
        highlight.valueHi,
        highlight.valuePa,
        highlight.descriptionEn,
        highlight.descriptionHi,
        highlight.descriptionPa,
        highlight.order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] }),
  });
}

export function useUpdateHighlight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (highlight: Highlight) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHighlight(
        highlight.id,
        highlight.icon,
        highlight.titleEn,
        highlight.titleHi,
        highlight.titlePa,
        highlight.valueEn,
        highlight.valueHi,
        highlight.valuePa,
        highlight.descriptionEn,
        highlight.descriptionHi,
        highlight.descriptionPa,
        highlight.order,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] }),
  });
}

export function useDeleteHighlight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteHighlight(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] }),
  });
}

export function useReorderHighlights() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => {
      if (!actor) throw new Error("Actor not ready");
      const orders: Array<[string, bigint]> = ids.map(
        (id, idx) => [id, BigInt(idx)] as [string, bigint],
      );
      return actor.reorderHighlights(orders);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] }),
  });
}

// ── Alumni ────────────────────────────────────────────────────────────────────

export function useAlumniRecords() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<AlumniRecord[]>({
    queryKey: ["alumni"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAlumni();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAlumniCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<bigint>({
    queryKey: ["alumniCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getAlumniCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterAlumni() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      name,
      mobile,
      yearOfStudy,
      presentAddress,
      email,
    }: {
      name: string;
      mobile: string;
      yearOfStudy: string;
      presentAddress: string;
      email: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.registerAlumni(
        name,
        mobile,
        yearOfStudy,
        presentAddress,
        email,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["alumni"] });
      qc.invalidateQueries({ queryKey: ["alumniCount"] });
    },
  });
}

export function useDeleteAlumni() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteAlumniRecord(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["alumni"] });
      qc.invalidateQueries({ queryKey: ["alumniCount"] });
    },
  });
}

// ── Notice ────────────────────────────────────────────────────────────────────

// Extra notice settings stored in localStorage (not in backend schema)
const NOTICE_EXTRA_KEY = "notice_extra_settings";

export interface NoticeExtraSettings {
  imageUrl?: string;
  fontFamily?: string;
  textAlign?: string;
  canvasSize?: string;
}

function loadNoticeExtra(): NoticeExtraSettings {
  try {
    const raw = localStorage.getItem(NOTICE_EXTRA_KEY);
    if (raw) return JSON.parse(raw) as NoticeExtraSettings;
  } catch {
    // ignore
  }
  return {};
}

function saveNoticeExtra(extra: NoticeExtraSettings): void {
  try {
    localStorage.setItem(NOTICE_EXTRA_KEY, JSON.stringify(extra));
  } catch {
    // ignore
  }
}

export { loadNoticeExtra, saveNoticeExtra };

export interface Notice {
  title: string;
  titleEn: string;
  titleHi: string;
  titlePa: string;
  content: string;
  contentEn: string;
  contentHi: string;
  contentPa: string;
  isEnabled: boolean;
  fontSize?: string;
  fontColor?: string;
  isBold?: boolean;
  isItalic?: boolean;
  isUnderline?: boolean;
  // Extra fields stored locally
  imageUrl?: string;
  fontFamily?: string;
  textAlign?: string;
  canvasSize?: string;
}

export function useNotice() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Notice>({
    queryKey: ["notice"],
    queryFn: async () => {
      const extra = loadNoticeExtra();
      if (!actor)
        return {
          title: "",
          titleEn: "",
          titleHi: "",
          titlePa: "",
          content: "",
          contentEn: "",
          contentHi: "",
          contentPa: "",
          isEnabled: false,
          ...extra,
        };
      try {
        const raw = await actor.getNotice();
        return {
          title: raw.titleEn,
          titleEn: raw.titleEn,
          titleHi: raw.titleHi,
          titlePa: raw.titlePa,
          content: raw.contentEn,
          contentEn: raw.contentEn,
          contentHi: raw.contentHi,
          contentPa: raw.contentPa,
          isEnabled: raw.isEnabled,
          fontSize: raw.fontSize ?? "large",
          fontColor: raw.fontColor ?? "#1a1a1a",
          isBold: raw.isBold ?? true,
          isItalic: raw.isItalic ?? false,
          isUnderline: raw.isUnderline ?? false,
          // New fields now stored in backend; localStorage as fallback
          imageUrl: raw.imageUrl ?? extra.imageUrl ?? "",
          canvasSize: raw.canvasSize ?? extra.canvasSize ?? "medium",
          fontFamily: raw.fontFamily ?? extra.fontFamily ?? "sans-serif",
          textAlign: raw.textAlign ?? extra.textAlign ?? "left",
        };
      } catch {
        return {
          title: "",
          titleEn: "",
          titleHi: "",
          titlePa: "",
          content: "",
          contentEn: "",
          contentHi: "",
          contentPa: "",
          isEnabled: false,
          ...extra,
        };
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateNotice() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      titleEn,
      titleHi,
      titlePa,
      contentEn,
      contentHi,
      contentPa,
      fontSize,
      fontColor,
      isBold,
      isItalic,
      isUnderline,
      imageUrl,
      fontFamily,
      textAlign,
      canvasSize,
    }: {
      titleEn: string;
      titleHi: string;
      titlePa: string;
      contentEn: string;
      contentHi: string;
      contentPa: string;
      fontSize?: string;
      fontColor?: string;
      isBold?: boolean;
      isItalic?: boolean;
      isUnderline?: boolean;
      imageUrl?: string;
      fontFamily?: string;
      textAlign?: string;
      canvasSize?: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      // Persist extra settings locally as well (for fast initial render)
      saveNoticeExtra({ imageUrl, fontFamily, textAlign, canvasSize });
      return actor.updateNotice(
        titleEn,
        titleHi,
        titlePa,
        contentEn,
        contentHi,
        contentPa,
        fontSize ?? "large",
        fontColor ?? "#1a1a1a",
        isBold ?? true,
        isItalic ?? false,
        isUnderline ?? false,
        imageUrl?.trim() ? imageUrl.trim() : null,
        canvasSize ?? "medium",
        fontFamily ?? "sans-serif",
        textAlign ?? "left",
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notice"] }),
  });
}

export function useSetNoticeEnabled() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (enabled: boolean) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setNoticeEnabled(enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notice"] }),
  });
}

// ── Visitor Counter ────────────────────────────────────────────────────────────

export function useVisitorCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<bigint>({
    queryKey: ["visitorCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getVisitorCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIncrementVisitors() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.incrementAndGetVisitors();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["visitorCount"] }),
  });
}
