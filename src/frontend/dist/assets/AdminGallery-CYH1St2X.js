import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-cWnd0yK_.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { g as useAlbums, B as usePhotos, K as useAddAlbum, L as useUpdateAlbum, M as useDeleteAlbum, N as useAddPhoto, O as useUpdatePhoto, P as useDeletePhoto } from "./useBackend-DAxSqeDc.js";
import { c as convertGoogleDriveUrl } from "./driveUtils-ZA6i_EB4.js";
import { C as ChevronLeft } from "./chevron-left-BkcnyYZ-.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { X } from "./x-BFiRA8Rf.js";
import { I as Image } from "./users-round-BoLox22d.js";
import { P as Pencil } from "./pencil-DVaDBYfo.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import "./index-DEROsjMS.js";
import "./index-BzM1XxH1.js";
import "./Combination-zYl-aTOk.js";
import "./index-CblCY63I.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./star-7Ks2CAM2.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const emptyAlbumForm = () => ({
  nameEn: "",
  nameHi: "",
  namePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  coverImageUrl: ""
});
const emptyPhotoForm = () => ({
  imageUrl: "",
  captionEn: "",
  captionHi: "",
  captionPa: ""
});
function AdminGallery() {
  const { data: albums } = useAlbums();
  const { data: photos } = usePhotos();
  const addAlbum = useAddAlbum();
  const updateAlbum = useUpdateAlbum();
  const deleteAlbum = useDeleteAlbum();
  const addPhoto = useAddPhoto();
  const updatePhoto = useUpdatePhoto();
  const deletePhoto = useDeletePhoto();
  const [selectedAlbum, setSelectedAlbum] = reactExports.useState(null);
  const [editingAlbum, setEditingAlbum] = reactExports.useState(null);
  const [albumForm, setAlbumForm] = reactExports.useState(emptyAlbumForm());
  const [showAlbumForm, setShowAlbumForm] = reactExports.useState(false);
  const [photoForm, setPhotoForm] = reactExports.useState(emptyPhotoForm());
  const [showPhotoForm, setShowPhotoForm] = reactExports.useState(false);
  const [editingPhoto, setEditingPhoto] = reactExports.useState(null);
  const [editPhotoForm, setEditPhotoForm] = reactExports.useState(
    emptyPhotoForm()
  );
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  function openAddAlbum() {
    setEditingAlbum(null);
    setAlbumForm(emptyAlbumForm());
    setShowAlbumForm(true);
  }
  function openEditAlbum(a) {
    setEditingAlbum(a);
    setAlbumForm({
      nameEn: a.nameEn,
      nameHi: a.nameHi,
      namePa: a.namePa,
      descriptionEn: a.descriptionEn,
      descriptionHi: a.descriptionHi,
      descriptionPa: a.descriptionPa,
      coverImageUrl: a.coverImageUrl
    });
    setShowAlbumForm(true);
  }
  function openEditPhoto(photo) {
    setEditingPhoto(photo);
    setEditPhotoForm({
      imageUrl: photo.imageUrl,
      captionEn: photo.captionEn,
      captionHi: photo.captionHi,
      captionPa: photo.captionPa
    });
  }
  async function handleAlbumSubmit(e) {
    e.preventDefault();
    const converted = {
      ...albumForm,
      coverImageUrl: convertGoogleDriveUrl(albumForm.coverImageUrl, "image")
    };
    try {
      if (editingAlbum) {
        await updateAlbum.mutateAsync({ ...editingAlbum, ...converted });
        ue.success("Album updated.");
      } else {
        await addAlbum.mutateAsync({ ...converted, id: BigInt(0) });
        ue.success("Album created.");
      }
      setShowAlbumForm(false);
    } catch {
      ue.error("Failed to save album.");
    }
  }
  async function handleAddPhoto(e) {
    e.preventDefault();
    if (!selectedAlbum) return;
    try {
      await addPhoto.mutateAsync({
        id: BigInt(0),
        albumId: selectedAlbum.id,
        imageUrl: convertGoogleDriveUrl(photoForm.imageUrl, "image"),
        captionEn: photoForm.captionEn,
        captionHi: photoForm.captionHi,
        captionPa: photoForm.captionPa
      });
      ue.success("Photo added.");
      setPhotoForm(emptyPhotoForm());
      setShowPhotoForm(false);
    } catch {
      ue.error("Failed to add photo.");
    }
  }
  async function handleEditPhotoSubmit(e) {
    e.preventDefault();
    if (!editingPhoto) return;
    try {
      await updatePhoto.mutateAsync({
        ...editingPhoto,
        imageUrl: convertGoogleDriveUrl(editPhotoForm.imageUrl, "image"),
        captionEn: editPhotoForm.captionEn,
        captionHi: editPhotoForm.captionHi,
        captionPa: editPhotoForm.captionPa
      });
      ue.success("Photo updated.");
      setEditingPhoto(null);
    } catch {
      ue.error("Failed to update photo.");
    }
  }
  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === "album") {
        await deleteAlbum.mutateAsync(deleteTarget.id);
        ue.success("Album deleted.");
        setSelectedAlbum(null);
      } else {
        await deletePhoto.mutateAsync(deleteTarget.id);
        ue.success("Photo deleted.");
      }
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const albumPhotos = selectedAlbum ? (photos ?? []).filter((p) => p.albumId === selectedAlbum.id) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Gallery", children: selectedAlbum ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setSelectedAlbum(null),
          className: "flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent transition-colors mb-4",
          "data-ocid": "gallery-admin-back",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
            " Back to Albums"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-primary text-xl", children: selectedAlbum.nameEn }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            albumPhotos.length,
            " photos"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowPhotoForm(true),
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": "add-photo-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              " Add Photo"
            ]
          }
        )
      ] }),
      showPhotoForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleAddPhoto,
          className: "bg-card border border-border rounded p-5 mb-5 space-y-4",
          "data-ocid": "photo-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-primary", children: "Add New Photo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "photo-url", children: "Image URL *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "photo-url",
                  required: true,
                  type: "url",
                  value: photoForm.imageUrl,
                  onChange: (e) => setPhotoForm({ ...photoForm, imageUrl: e.target.value }),
                  "data-ocid": "photo-url-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
              const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Caption" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: langPlaceholder(lang, "caption"),
                    value: photoForm[`caption${cap}`],
                    onChange: (e) => setPhotoForm({
                      ...photoForm,
                      [`caption${cap}`]: e.target.value
                    }),
                    "data-ocid": `photo-caption-${lang}`
                  }
                )
              ] });
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "bg-primary text-primary-foreground hover:bg-primary/90",
                  disabled: addPhoto.isPending,
                  "data-ocid": "photo-save-btn",
                  children: "Add Photo"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => setShowPhotoForm(false),
                  children: "Cancel"
                }
              )
            ] })
          ]
        }
      ),
      editingPhoto && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "fixed inset-0 z-50 bg-foreground/50 flex items-center justify-center p-4",
          onClick: () => setEditingPhoto(null),
          onKeyUp: (e) => e.key === "Escape" && setEditingPhoto(null),
          role: "presentation",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleEditPhotoSubmit,
              className: "bg-card border border-border rounded-lg p-6 w-full max-w-md space-y-4 shadow-xl",
              onClick: (e) => e.stopPropagation(),
              onKeyUp: (e) => e.stopPropagation(),
              "data-ocid": "edit-photo-form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-bold text-primary text-lg", children: "Edit Photo" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setEditingPhoto(null),
                      "aria-label": "Close",
                      className: "text-muted-foreground hover:text-foreground",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-photo-url", children: "Image URL *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "edit-photo-url",
                      required: true,
                      type: "url",
                      value: editPhotoForm.imageUrl,
                      onChange: (e) => setEditPhotoForm({
                        ...editPhotoForm,
                        imageUrl: e.target.value
                      }),
                      "data-ocid": "edit-photo-url-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Caption" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: langPlaceholder(lang, "caption"),
                        value: editPhotoForm[`caption${cap}`],
                        onChange: (e) => setEditPhotoForm({
                          ...editPhotoForm,
                          [`caption${cap}`]: e.target.value
                        }),
                        "data-ocid": `edit-photo-caption-${lang}`
                      }
                    )
                  ] });
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      className: "bg-primary text-primary-foreground hover:bg-primary/90",
                      disabled: updatePhoto.isPending,
                      "data-ocid": "edit-photo-save-btn",
                      children: "Save Changes"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      onClick: () => setEditingPhoto(null),
                      children: "Cancel"
                    }
                  )
                ] })
              ]
            }
          )
        }
      ),
      albumPhotos.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-12 text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-8 h-8 mx-auto mb-2 text-muted-foreground/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No photos in this album. Add your first photo above." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3",
          "data-ocid": "admin-photos-grid",
          children: albumPhotos.map((photo) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative group aspect-square bg-muted rounded overflow-hidden card-shadow",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: photo.imageUrl,
                    alt: photo.captionEn,
                    className: "w-full h-full object-cover"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "secondary",
                      onClick: () => openEditPhoto(photo),
                      "aria-label": "Edit photo",
                      "data-ocid": `edit-photo-${photo.id}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "destructive",
                      onClick: () => setDeleteTarget({ type: "photo", id: photo.id }),
                      "aria-label": "Delete photo",
                      "data-ocid": `delete-photo-${photo.id}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ] }),
                photo.captionEn && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute bottom-0 left-0 right-0 bg-foreground/60 text-primary-foreground text-xs p-1 truncate", children: photo.captionEn })
              ]
            },
            photo.id.toString()
          ))
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAddAlbum,
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": "add-album-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Add Album"
          ]
        }
      ) }),
      showAlbumForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleAlbumSubmit,
          className: "bg-card border border-border rounded p-6 mb-6 space-y-4",
          "data-ocid": "album-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-lg", children: [
              editingAlbum ? "Edit" : "Add",
              " Album"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "alb-cover", children: "Cover Image URL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "alb-cover",
                  type: "url",
                  value: albumForm.coverImageUrl,
                  onChange: (e) => setAlbumForm({
                    ...albumForm,
                    coverImageUrl: e.target.value
                  }),
                  "data-ocid": "album-cover-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
              const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                    "Album Name ",
                    lang === "en" ? "*" : "(optional)"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      required: lang === "en",
                      placeholder: langPlaceholder(lang, "album name"),
                      value: albumForm[`name${cap}`],
                      onChange: (e) => setAlbumForm({
                        ...albumForm,
                        [`name${cap}`]: e.target.value
                      }),
                      "data-ocid": `album-name-${lang}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: langPlaceholder(lang, "description"),
                      value: albumForm[`description${cap}`],
                      onChange: (e) => setAlbumForm({
                        ...albumForm,
                        [`description${cap}`]: e.target.value
                      }),
                      "data-ocid": `album-desc-${lang}`
                    }
                  )
                ] })
              ] });
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  className: "bg-primary text-primary-foreground hover:bg-primary/90",
                  disabled: addAlbum.isPending || updateAlbum.isPending,
                  "data-ocid": "album-save-btn",
                  children: [
                    editingAlbum ? "Update" : "Add",
                    " Album"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => setShowAlbumForm(false),
                  children: "Cancel"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
          "data-ocid": "admin-albums-grid",
          children: (albums ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-8 col-span-3", children: "No albums yet. Create your first album above." }) : (albums ?? []).map((album) => {
            const count = (photos ?? []).filter(
              (p) => p.albumId === album.id
            ).length;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded overflow-hidden card-shadow",
                "data-ocid": `album-row-${album.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedAlbum(album),
                      className: "w-full text-left",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted overflow-hidden", children: album.coverImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: album.coverImageUrl,
                          alt: album.nameEn,
                          className: "w-full h-full object-cover hover:scale-105 transition-transform"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-8 h-8 text-muted-foreground/40" }) }) })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: album.nameEn }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        count,
                        " photo",
                        count !== 1 ? "s" : ""
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          size: "icon",
                          variant: "ghost",
                          onClick: () => openEditAlbum(album),
                          "aria-label": "Edit album",
                          "data-ocid": `edit-album-${album.id}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          size: "icon",
                          variant: "ghost",
                          className: "text-destructive hover:text-destructive",
                          onClick: () => setDeleteTarget({ type: "album", id: album.id }),
                          "aria-label": "Delete album",
                          "data-ocid": `delete-album-${album.id}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] })
                  ] })
                ]
              },
              album.id.toString()
            );
          })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
              "Delete ",
              (deleteTarget == null ? void 0 : deleteTarget.type) === "album" ? "Album" : "Photo",
              "?"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-gallery",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminGallery as default
};
