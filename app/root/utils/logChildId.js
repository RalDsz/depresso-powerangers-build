// utils/logChildId.js
export const logChildId = (user) => {
  if (user?._id) {
    console.log("👶 Current child ID:", user._id);
    return user._id; // so you can reuse it in your create/booking payload
  } else {
    console.log("⚠️ No child ID found. Is user logged in and synced to Mongo?");
    return null;
  }
};
