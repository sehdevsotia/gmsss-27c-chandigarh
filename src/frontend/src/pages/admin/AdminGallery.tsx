import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ImageIcon, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { GalleryAlbum, GalleryPhoto } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddAlbum,
  useAddPhoto,
  useAlbums,
  useDeleteAlbum,
  useDeletePhoto,
  usePhotos,
  useUpdateAlbum,
  useUpdatePhoto,
} from "../../hooks/useBackend";
import { convertGoogleDriveUrl } from "../../lib/driveUtils";

interface AlbumForm {
  nameEn: string;
  nameHi: string;
  namePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
  coverImageUrl: string;
}

interface PhotoForm {
  imageUrl: string;
  captionEn: string;
  captionHi: string;
  captionPa: string;
}

const emptyAlbumForm = (): AlbumForm => ({
  nameEn: "",
  nameHi: "",
  namePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  coverImageUrl: "",
});

const emptyPhotoForm = (): PhotoForm => ({
  imageUrl: "",
  captionEn: "",
  captionHi: "",
  captionPa: "",
});

export default function AdminGallery() {
  const { data: albums } = useAlbums();
  const { data: photos } = usePhotos();
  const addAlbum = useAddAlbum();
  const updateAlbum = useUpdateAlbum();
  const deleteAlbum = useDeleteAlbum();
  const addPhoto = useAddPhoto();
  const updatePhoto = useUpdatePhoto();
  const deletePhoto = useDeletePhoto();

  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [editingAlbum, setEditingAlbum] = useState<GalleryAlbum | null>(null);
  const [albumForm, setAlbumForm] = useState<AlbumForm>(emptyAlbumForm());
  const [showAlbumForm, setShowAlbumForm] = useState(false);
  const [photoForm, setPhotoForm] = useState<PhotoForm>(emptyPhotoForm());
  const [showPhotoForm, setShowPhotoForm] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [editPhotoForm, setEditPhotoForm] = useState<PhotoForm>(
    emptyPhotoForm(),
  );
  const [deleteTarget, setDeleteTarget] = useState<{
    type: "album" | "photo";
    id: bigint;
  } | null>(null);

  function openAddAlbum() {
    setEditingAlbum(null);
    setAlbumForm(emptyAlbumForm());
    setShowAlbumForm(true);
  }

  function openEditAlbum(a: GalleryAlbum) {
    setEditingAlbum(a);
    setAlbumForm({
      nameEn: a.nameEn,
      nameHi: a.nameHi,
      namePa: a.namePa,
      descriptionEn: a.descriptionEn,
      descriptionHi: a.descriptionHi,
      descriptionPa: a.descriptionPa,
      coverImageUrl: a.coverImageUrl,
    });
    setShowAlbumForm(true);
  }

  function openEditPhoto(photo: GalleryPhoto) {
    setEditingPhoto(photo);
    setEditPhotoForm({
      imageUrl: photo.imageUrl,
      captionEn: photo.captionEn,
      captionHi: photo.captionHi,
      captionPa: photo.captionPa,
    });
  }

  async function handleAlbumSubmit(e: React.FormEvent) {
    e.preventDefault();
    const converted = {
      ...albumForm,
      coverImageUrl: convertGoogleDriveUrl(albumForm.coverImageUrl, "image"),
    };
    try {
      if (editingAlbum) {
        await updateAlbum.mutateAsync({ ...editingAlbum, ...converted });
        toast.success("Album updated.");
      } else {
        await addAlbum.mutateAsync({ ...converted, id: BigInt(0) });
        toast.success("Album created.");
      }
      setShowAlbumForm(false);
    } catch {
      toast.error("Failed to save album.");
    }
  }

  async function handleAddPhoto(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedAlbum) return;
    try {
      await addPhoto.mutateAsync({
        id: BigInt(0),
        albumId: selectedAlbum.id,
        imageUrl: convertGoogleDriveUrl(photoForm.imageUrl, "image"),
        captionEn: photoForm.captionEn,
        captionHi: photoForm.captionHi,
        captionPa: photoForm.captionPa,
      });
      toast.success("Photo added.");
      setPhotoForm(emptyPhotoForm());
      setShowPhotoForm(false);
    } catch {
      toast.error("Failed to add photo.");
    }
  }

  async function handleEditPhotoSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingPhoto) return;
    try {
      await updatePhoto.mutateAsync({
        ...editingPhoto,
        imageUrl: convertGoogleDriveUrl(editPhotoForm.imageUrl, "image"),
        captionEn: editPhotoForm.captionEn,
        captionHi: editPhotoForm.captionHi,
        captionPa: editPhotoForm.captionPa,
      });
      toast.success("Photo updated.");
      setEditingPhoto(null);
    } catch {
      toast.error("Failed to update photo.");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === "album") {
        await deleteAlbum.mutateAsync(deleteTarget.id);
        toast.success("Album deleted.");
        setSelectedAlbum(null);
      } else {
        await deletePhoto.mutateAsync(deleteTarget.id);
        toast.success("Photo deleted.");
      }
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const albumPhotos = selectedAlbum
    ? (photos ?? []).filter((p) => p.albumId === selectedAlbum.id)
    : [];

  return (
    <ProtectedRoute>
      <AdminLayout title="Gallery">
        {selectedAlbum ? (
          <div>
            <button
              type="button"
              onClick={() => setSelectedAlbum(null)}
              className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent transition-colors mb-4"
              data-ocid="gallery-admin-back"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Albums
            </button>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-bold text-primary text-xl">
                  {selectedAlbum.nameEn}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {albumPhotos.length} photos
                </p>
              </div>
              <Button
                onClick={() => setShowPhotoForm(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-ocid="add-photo-btn"
              >
                <Plus className="w-4 h-4 mr-1" /> Add Photo
              </Button>
            </div>

            {showPhotoForm && (
              <form
                onSubmit={handleAddPhoto}
                className="bg-card border border-border rounded p-5 mb-5 space-y-4"
                data-ocid="photo-form"
              >
                <h4 className="font-semibold text-primary">Add New Photo</h4>
                <div className="space-y-1.5">
                  <Label htmlFor="photo-url">Image URL *</Label>
                  <Input
                    id="photo-url"
                    required
                    type="url"
                    value={photoForm.imageUrl}
                    onChange={(e) =>
                      setPhotoForm({ ...photoForm, imageUrl: e.target.value })
                    }
                    data-ocid="photo-url-input"
                  />
                </div>
                <LangTabs>
                  {(lang) => {
                    const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                    return (
                      <div className="space-y-1.5">
                        <Label>Caption</Label>
                        <Input
                          placeholder={langPlaceholder(lang, "caption")}
                          value={
                            photoForm[
                              `caption${cap}` as
                                | "captionEn"
                                | "captionHi"
                                | "captionPa"
                            ]
                          }
                          onChange={(e) =>
                            setPhotoForm({
                              ...photoForm,
                              [`caption${cap}`]: e.target.value,
                            })
                          }
                          data-ocid={`photo-caption-${lang}`}
                        />
                      </div>
                    );
                  }}
                </LangTabs>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={addPhoto.isPending}
                    data-ocid="photo-save-btn"
                  >
                    Add Photo
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowPhotoForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {/* Edit Photo Modal */}
            {editingPhoto && (
              <div
                className="fixed inset-0 z-50 bg-foreground/50 flex items-center justify-center p-4"
                onClick={() => setEditingPhoto(null)}
                onKeyUp={(e) => e.key === "Escape" && setEditingPhoto(null)}
                role="presentation"
              >
                <form
                  onSubmit={handleEditPhotoSubmit}
                  className="bg-card border border-border rounded-lg p-6 w-full max-w-md space-y-4 shadow-xl"
                  onClick={(e) => e.stopPropagation()}
                  onKeyUp={(e) => e.stopPropagation()}
                  data-ocid="edit-photo-form"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-primary text-lg">
                      Edit Photo
                    </h4>
                    <button
                      type="button"
                      onClick={() => setEditingPhoto(null)}
                      aria-label="Close"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="edit-photo-url">Image URL *</Label>
                    <Input
                      id="edit-photo-url"
                      required
                      type="url"
                      value={editPhotoForm.imageUrl}
                      onChange={(e) =>
                        setEditPhotoForm({
                          ...editPhotoForm,
                          imageUrl: e.target.value,
                        })
                      }
                      data-ocid="edit-photo-url-input"
                    />
                  </div>
                  <LangTabs>
                    {(lang) => {
                      const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                      return (
                        <div className="space-y-1.5">
                          <Label>Caption</Label>
                          <Input
                            placeholder={langPlaceholder(lang, "caption")}
                            value={
                              editPhotoForm[
                                `caption${cap}` as
                                  | "captionEn"
                                  | "captionHi"
                                  | "captionPa"
                              ]
                            }
                            onChange={(e) =>
                              setEditPhotoForm({
                                ...editPhotoForm,
                                [`caption${cap}`]: e.target.value,
                              })
                            }
                            data-ocid={`edit-photo-caption-${lang}`}
                          />
                        </div>
                      );
                    }}
                  </LangTabs>
                  <div className="flex gap-2 pt-1">
                    <Button
                      type="submit"
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={updatePhoto.isPending}
                      data-ocid="edit-photo-save-btn"
                    >
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setEditingPhoto(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {albumPhotos.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ImageIcon className="w-8 h-8 mx-auto mb-2 text-muted-foreground/40" />
                <p className="text-sm">
                  No photos in this album. Add your first photo above.
                </p>
              </div>
            ) : (
              <div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                data-ocid="admin-photos-grid"
              >
                {albumPhotos.map((photo: GalleryPhoto) => (
                  <div
                    key={photo.id.toString()}
                    className="relative group aspect-square bg-muted rounded overflow-hidden card-shadow"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.captionEn}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button
                        size="icon"
                        variant="secondary"
                        onClick={() => openEditPhoto(photo)}
                        aria-label="Edit photo"
                        data-ocid={`edit-photo-${photo.id}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() =>
                          setDeleteTarget({ type: "photo", id: photo.id })
                        }
                        aria-label="Delete photo"
                        data-ocid={`delete-photo-${photo.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    {photo.captionEn && (
                      <p className="absolute bottom-0 left-0 right-0 bg-foreground/60 text-primary-foreground text-xs p-1 truncate">
                        {photo.captionEn}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="flex justify-end mb-6">
              <Button
                onClick={openAddAlbum}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-ocid="add-album-btn"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Album
              </Button>
            </div>

            {showAlbumForm && (
              <form
                onSubmit={handleAlbumSubmit}
                className="bg-card border border-border rounded p-6 mb-6 space-y-4"
                data-ocid="album-form"
              >
                <h3 className="font-display font-bold text-primary text-lg">
                  {editingAlbum ? "Edit" : "Add"} Album
                </h3>
                <div className="space-y-1.5">
                  <Label htmlFor="alb-cover">Cover Image URL</Label>
                  <Input
                    id="alb-cover"
                    type="url"
                    value={albumForm.coverImageUrl}
                    onChange={(e) =>
                      setAlbumForm({
                        ...albumForm,
                        coverImageUrl: e.target.value,
                      })
                    }
                    data-ocid="album-cover-input"
                  />
                </div>
                <LangTabs>
                  {(lang) => {
                    const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                    return (
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <Label>
                            Album Name {lang === "en" ? "*" : "(optional)"}
                          </Label>
                          <Input
                            required={lang === "en"}
                            placeholder={langPlaceholder(lang, "album name")}
                            value={
                              albumForm[
                                `name${cap}` as "nameEn" | "nameHi" | "namePa"
                              ]
                            }
                            onChange={(e) =>
                              setAlbumForm({
                                ...albumForm,
                                [`name${cap}`]: e.target.value,
                              })
                            }
                            data-ocid={`album-name-${lang}`}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Description</Label>
                          <Input
                            placeholder={langPlaceholder(lang, "description")}
                            value={
                              albumForm[
                                `description${cap}` as
                                  | "descriptionEn"
                                  | "descriptionHi"
                                  | "descriptionPa"
                              ]
                            }
                            onChange={(e) =>
                              setAlbumForm({
                                ...albumForm,
                                [`description${cap}`]: e.target.value,
                              })
                            }
                            data-ocid={`album-desc-${lang}`}
                          />
                        </div>
                      </div>
                    );
                  }}
                </LangTabs>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={addAlbum.isPending || updateAlbum.isPending}
                    data-ocid="album-save-btn"
                  >
                    {editingAlbum ? "Update" : "Add"} Album
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAlbumForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            <div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              data-ocid="admin-albums-grid"
            >
              {(albums ?? []).length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-8 col-span-3">
                  No albums yet. Create your first album above.
                </p>
              ) : (
                (albums ?? []).map((album) => {
                  const count = (photos ?? []).filter(
                    (p) => p.albumId === album.id,
                  ).length;
                  return (
                    <div
                      key={album.id.toString()}
                      className="bg-card border border-border rounded overflow-hidden card-shadow"
                      data-ocid={`album-row-${album.id}`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedAlbum(album)}
                        className="w-full text-left"
                      >
                        <div className="aspect-video bg-muted overflow-hidden">
                          {album.coverImageUrl ? (
                            <img
                              src={album.coverImageUrl}
                              alt={album.nameEn}
                              className="w-full h-full object-cover hover:scale-105 transition-transform"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ImageIcon className="w-8 h-8 text-muted-foreground/40" />
                            </div>
                          )}
                        </div>
                      </button>
                      <div className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm text-foreground">
                            {album.nameEn}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {count} photo{count !== 1 ? "s" : ""}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => openEditAlbum(album)}
                            aria-label="Edit album"
                            data-ocid={`edit-album-${album.id}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() =>
                              setDeleteTarget({ type: "album", id: album.id })
                            }
                            aria-label="Delete album"
                            data-ocid={`delete-album-${album.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </AdminLayout>

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {deleteTarget?.type === "album" ? "Album" : "Photo"}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-gallery"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
}
