// "use client";

// import { useEffect, useState } from "react";
// import api from "../../lib/api";
// import { Input } from "../../components/ui/input";
// import { Button } from "../../components/ui/button";

// export default function ProfilePage() {
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [changingPwd, setChangingPwd] = useState(false);
//   const [profile, setProfile] = useState({
//     id: null,
//     email: "",
//     name: "",
//     phone: "",
//     profileImage: null,
//     role: null,
//   });

//   const [pwdForm, setPwdForm] = useState({ oldPass: "", newPass: "" });
//   const [imageFile, setImageFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);

//   // Try two common endpoints: /user/profile then /user
//   const loadProfile = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/user/profile");
//       setProfile((p) => ({ ...p, ...res.data }));
//     } catch (err1) {
//       // fallback
//       try {
//         const res2 = await api.get("/user");
//         setProfile((p) => ({ ...p, ...res2.data }));
//       } catch (err2) {
//         console.error("Failed to load profile", err1, err2);
//         alert("Failed to load profile. Make sure you are logged in.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProfile();
//     // preview cleanup
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // Save basic profile (name, email, phone)
//   const saveProfile = async () => {
//     setSaving(true);
//     try {
//       // Try PATCH /user/profile then /user
//       try {
//         const res = await api.patch("/user/profile", {
//           name: profile.name,
//           email: profile.email,
//           phone: profile.phone,
//         });
//         setProfile((p) => ({ ...p, ...res.data }));
//       } catch (e) {
//         const res2 = await api.patch("/user", {
//           name: profile.name,
//           email: profile.email,
//           phone: profile.phone,
//         });
//         setProfile((p) => ({ ...p, ...res2.data }));
//       }

//       // update localStorage user so Navbar shows new name
//       const stored = localStorage.getItem("user");
//       if (stored) {
//         const u = JSON.parse(stored);
//         const updated = { ...u, name: profile.name, email: profile.email, phone: profile.phone };
//         localStorage.setItem("user", JSON.stringify(updated));
//       }

//       alert("Profile updated");
//     } catch (err) {
//       console.error("Save profile failed", err);
//       alert("Failed to save profile");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Change password
//   const handleChangePassword = async () => {
//     if (!pwdForm.oldPass || !pwdForm.newPass) {
//       alert("Provide both old and new passwords");
//       return;
//     }
//     setChangingPwd(true);
//     try {
//       // Try endpoint name variations
//       try {
//         await api.post("/user/change-password", { oldPass: pwdForm.oldPass, newPass: pwdForm.newPass });
//       } catch (e) {
//         await api.post("/user/changePassword", { oldPass: pwdForm.oldPass, newPass: pwdForm.newPass });
//       }
//       alert("Password changed successfully");
//       setPwdForm({ oldPass: "", newPass: "" });
//     } catch (err) {
//       console.error("Change password failed", err);
//       alert("Failed to change password. Check your old password.");
//     } finally {
//       setChangingPwd(false);
//     }
//   };

//   // Upload profile image
//   const uploadImage = async () => {
//     if (!imageFile) {
//       alert("Pick an image first");
//       return;
//     }
//     const fd = new FormData();
//     fd.append("image", imageFile);

//     try {
//       // Try common endpoint names
//       try {
//         const res = await api.post("/user/profile/image", fd, { headers: { "Content-Type": "multipart/form-data" } });
//         setProfile((p) => ({ ...p, profileImage: res.data.profileImage || res.data.profileImageUrl || res.data.imageUrl || p.profileImage }));
//       } catch (e1) {
//         try {
//           const res2 = await api.post("/user/upload-image", fd, { headers: { "Content-Type": "multipart/form-data" } });
//           setProfile((p) => ({ ...p, profileImage: res2.data.profileImage || res2.data.imageUrl || p.profileImage }));
//         } catch (e2) {
//           const res3 = await api.post("/user/image", fd, { headers: { "Content-Type": "multipart/form-data" } });
//           setProfile((p) => ({ ...p, profileImage: res3.data.profileImage || res3.data.imageUrl || p.profileImage }));
//         }
//       }

//       // Update localStorage user
//       const stored = localStorage.getItem("user");
//       if (stored) {
//         const u = JSON.parse(stored);
//         const updated = { ...u, profileImage: profile.profileImage };
//         localStorage.setItem("user", JSON.stringify(updated));
//       }

//       alert("Profile image uploaded");
//       setImageFile(null);
//       setPreviewUrl(null);
//       // reload profile to get correct path
//       loadProfile();
//     } catch (err) {
//       console.error("Image upload failed", err);
//       alert("Failed to upload image. Check server endpoint or file size.");
//     }
//   };

//   // File select handler
//   const onFileChange = (e) => {
//     const f = e.target.files && e.target.files[0];
//     if (!f) return;
//     setImageFile(f);
//     const url = URL.createObjectURL(f);
//     setPreviewUrl(url);
//   };

//   if (loading) return <div className="p-6">Loading profile...</div>;

//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">My Profile</h1>

//       <div className="flex gap-6 items-start">
//         <div>
//           <div className="w-36 h-36 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
//             {previewUrl ? (
//               <img src={previewUrl} alt="preview" className="w-full h-full object-cover" />
//             ) : profile.profileImage ? (
//               <img src={`http://localhost:3005/${profile.profileImage}`} alt="profile" className="w-full h-full object-cover" />
//             ) : (
//               <div className="text-gray-500">No Image</div>
//             )}
//           </div>

//           <div className="mt-3">
//             <input type="file" accept="image/*" onChange={onFileChange} />
//             {imageFile && (
//               <div className="mt-2">
//                 <Button onClick={uploadImage}>Upload Image</Button>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="flex-1">
//           <div className="mb-4">
//             <label className="block text-sm text-gray-600">Name</label>
//             <Input value={profile.name || ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
//           </div>

//           <div className="mb-4">
//             <label className="block text-sm text-gray-600">Email</label>
//             <Input value={profile.email || ""} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
//           </div>

//           <div className="mb-4">
//             <label className="block text-sm text-gray-600">Phone</label>
//             <Input value={profile.phone || ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
//           </div>

//           <div className="flex gap-3">
//             <Button onClick={saveProfile} disabled={saving}>{saving ? "Saving..." : "Save Profile"}</Button>
//             <Button variant="outline" onClick={loadProfile}>Reload</Button>
//           </div>

//           <hr className="my-6" />

//           <h2 className="text-lg font-semibold mb-2">Change Password</h2>
//           <div className="mb-2">
//             <Input type="password" placeholder="Old password" value={pwdForm.oldPass} onChange={(e) => setPwdForm({ ...pwdForm, oldPass: e.target.value })} />
//           </div>
//           <div className="mb-4">
//             <Input type="password" placeholder="New password" value={pwdForm.newPass} onChange={(e) => setPwdForm({ ...pwdForm, newPass: e.target.value })} />
//           </div>
//           <div>
//             <Button onClick={handleChangePassword} disabled={changingPwd}>{changingPwd ? "Changing..." : "Change Password"}</Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import api from "../../lib/api";
// import { Input } from "../../components/ui/input";
// import { Button } from "../../components/ui/button";

// export default function ProfilePage() {
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [profile, setProfile] = useState(null);

//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);

//   // ⭐ Load user profile using correct backend route
//   const loadProfile = async () => {
//     try {
//       const res = await api.get("/user/me");
//       setProfile(res.data);
//       setName(res.data.name);
//       setPhone(res.data.phone);
//     } catch (err) {
//       console.error("Failed to load profile", err);
//       alert("Login required to view profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProfile();
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, []);

//   if (loading) return <div className="p-6">Loading profile...</div>;
//   if (!profile) return <div className="p-6">Login required</div>;

//   // ⭐ Save name & phone
//   const saveProfile = async () => {
//     setSaving(true);
//     try {
//       await api.patch("/user/update", {
//         name,
//         phone,
//       });

//       // update localStorage user for navbar
//       const user = JSON.parse(localStorage.getItem("user"));
//       user.name = name;
//       user.phone = phone;
//       localStorage.setItem("user", JSON.stringify(user));

//       alert("Profile updated!");
//     } catch (err) {
//       console.error(err);
//       alert("Update failed");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ⭐ Change password
//   const changePassword = async () => {
//     const oldPass = prompt("Enter old password:");
//     const newPass = prompt("Enter new password:");

//     if (!oldPass || !newPass) return;

//     try {
//       await api.patch("/user/change-password", {
//       //  oldPassword:pwdForm.oldPass,
//       //  newPassword:pwdForm.newPass,
//       oldPass,
//       newPass,
//       });

//       alert("Password changed!");
//     } catch (err) {
//       console.error(err);
//       alert("Wrong old password");
//     }
//   };

//   // ⭐ Upload profile image
//   const uploadImage = async () => {
//     if (!imageFile) return alert("Choose an image first");

//     const fd = new FormData();
//     fd.append("file", imageFile);

//     try {
//       await api.post("/user/upload-image", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert("Image updated!");
//       loadProfile();
//     } catch (err) {
//       console.error(err);
//       alert("Upload failed");
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-6">My Profile</h1>

//       {/* Image */}
//       <div className="flex gap-6 items-start">
//         <div>
//           <div className="w-36 h-36 rounded overflow-hidden bg-gray-200">
//             {previewUrl ? (
//               <img src={previewUrl} className="w-full h-full object-cover" />
//             ) : profile.profileImage ? (
//               <img
//                 src={`http://localhost:3005/${profile.profileImage}`}
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <div className="text-center pt-10 text-gray-500">No Image</div>
//             )}
//           </div>

//           <input
//             type="file"
//             className="mt-3"
//             onChange={(e) => {
//               const f = e.target.files[0];
//               setImageFile(f);
//               setPreviewUrl(URL.createObjectURL(f));
//             }}
//           />

//           {imageFile && (
//             <Button className="mt-2" onClick={uploadImage}>
//               Upload Image
//             </Button>
//           )}
//         </div>

//         {/* Details */}
//         <div className="flex-1">
//           <label className="block text-sm text-gray-600">Name</label>
//           <Input
//             className="mb-3"
//             value={name || ""}
//             onChange={(e) => setName(e.target.value)}
//           />

//           <label className="block text-sm text-gray-600">Phone</label>
//           <Input
//             className="mb-3"
//             value={phone || ""}
//             onChange={(e) => setPhone(e.target.value)}
//           />

//           <Button onClick={saveProfile} disabled={saving}>
//             {saving ? "Saving..." : "Save Changes"}
//           </Button>

//           <Button
//             variant="outline"
//             className="ml-3"
//             onClick={() => loadProfile()}
//           >
//             Reload
//           </Button>

//           <Button
//             className="mt-5 bg-orange-600"
//             onClick={changePassword}
//           >
//             Change Password
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);

  const [profile, setProfile] = useState({
    id: null,
    email: "",
    name: "",
    phone: "",
    profileImage: null,
    role: null,
  });

  const [pwdForm, setPwdForm] = useState({ oldPass: "", newPass: "" });
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Load user profile
  const loadProfile = async () => {
    setLoading(true);
    try {
      const res = await api.get("/user/me");
      setProfile(res.data);
    } catch (err) {
      console.error("Failed to load profile", err);
      alert("Failed to load profile.");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // Save name, email, phone
  const saveProfile = async () => {
    setSaving(true);
    try {
      const res = await api.patch("/user/update", {
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
      });

      setProfile(res.data);

      // update navbar user
      const stored = localStorage.getItem("user");
      if (stored) {
        const updated = { ...JSON.parse(stored), ...res.data };
        localStorage.setItem("user", JSON.stringify(updated));
      }

      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
    setSaving(false);
  };

  // Change password
  const handleChangePassword = async () => {
    if (!pwdForm.oldPass || !pwdForm.newPass) {
      alert("Enter both old & new passwords");
      return;
    }

    setChangingPwd(true);
    try {
      await api.patch("/user/change-password", {
        oldPassword: pwdForm.oldPass,
        newPassword: pwdForm.newPass,
      });
      alert("Password changed!");
      setPwdForm({ oldPass: "", newPass: "" });
    } catch (err) {
      console.error(err);
      alert("Password change failed");
    }
    setChangingPwd(false);
  };

  // Handle Image Upload
  const uploadImage = async () => {
    if (!imageFile) return alert("Select image first");

    const fd = new FormData();
    fd.append("image", imageFile);

    try {
      const res = await api.patch("/user/upload-image", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProfile((p) => ({ ...p, profileImage: res.data.profileImage }));

      alert("Image updated!");
      setImageFile(null);
      setPreviewUrl(null);
      loadProfile();
    } catch (err) {
      console.error(err);
      alert("Image upload failed");
    }
  };

  if (loading) return <div className="p-6">Loading profile...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      <div className="flex gap-6 items-start">
        
        {/* Profile Image */}
        <div>
          <div className="w-36 h-36 bg-gray-100 rounded overflow-hidden">
            {previewUrl ? (
              <img src={previewUrl} className="w-full h-full object-cover" />
            ) : profile.profileImage ? (
              <img
                src={`http://localhost:3005/${profile.profileImage}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-gray-500 flex items-center justify-center h-full">
                No Image
              </div>
            )}
          </div>

          <div className="mt-3">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setImageFile(f);
                if (f) setPreviewUrl(URL.createObjectURL(f));
              }}
            />

            {imageFile && (
              <Button className="mt-2" onClick={uploadImage}>
                Upload
              </Button>
            )}
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <label className="block text-sm">Name</label>
          <Input
            value={profile.name || ""}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />

          <label className="block text-sm mt-4">Email</label>
          <Input
            value={profile.email || ""}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />

          <label className="block text-sm mt-4">Phone</label>
          <Input
            value={profile.phone || ""}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
          />

          <Button className="mt-4" onClick={saveProfile} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>

          <hr className="my-6" />

          <h2 className="font-semibold mb-2">Change Password</h2>

          <Input
            type="password"
            placeholder="Old Password"
            value={pwdForm.oldPass}
            onChange={(e) =>
              setPwdForm({ ...pwdForm, oldPass: e.target.value })
            }
          />

          <Input
            type="password"
            placeholder="New Password"
            className="mt-2"
            value={pwdForm.newPass}
            onChange={(e) =>
              setPwdForm({ ...pwdForm, newPass: e.target.value })
            }
          />

          <Button
            className="mt-3"
            onClick={handleChangePassword}
            disabled={changingPwd}
          >
            {changingPwd ? "Changing..." : "Change Password"}
          </Button>
        </div>
      </div>
    </div>
  );
}
