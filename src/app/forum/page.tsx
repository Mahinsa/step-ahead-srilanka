// //

// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ForumService } from "../../../lib/ForumService";

// // Integrated Components from your Landing Page
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import InquiryDialog from "../components/InquiryDialog";
// import AnimatedHeading from "../components/AnimatedHeading";
// import { fetchAuthSession } from "aws-amplify/auth";

// export default function ForumPage() {
//   // User & View State
//   const [user, setUser] = useState<any>(null);
//   const [isGuest, setIsGuest] = useState(false);
//   const [authMode, setAuthMode] = useState<
//     "login" | "signup" | "confirm" | null
//   >("login");
//   const [isDialogOpen, setIsDialogOpen] = useState(false);

//   // Feed State
//   const [posts, setPosts] = useState<any[]>([]);
//   const [newPostTitle, setNewPostTitle] = useState("");

//   // Auth Form States
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [nickname, setNickname] = useState("");
//   const [code, setCode] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Dialog Handlers for Header/Footer compatibility
//   const openInquiryDialog = () => setIsDialogOpen(true);
//   const closeInquiryDialog = () => setIsDialogOpen(false);

//   const loadPosts = useCallback(async () => {
//     try {
//       const data = await ForumService.getPosts();
//       setPosts(data);
//     } catch (err) {
//       console.error("Failed to fetch posts:", err);
//     }
//   }, []);

//   useEffect(() => {
//     ForumService.checkAuth().then((u) => {
//       if (u) {
//         setUser(u);
//         setAuthMode(null);
//       }
//     });
//     if (user || isGuest) {
//       loadPosts();
//       console.log("posts........", posts);
//     }
//   }, [user, isGuest, loadPosts]);

//   // --- AUTH HANDLERS ---
//   const handleLogin = async () => {
//     if (!email || password.length < 6)
//       return alert("Valid email and password required.");
//     setLoading(true);
//     try {
//       await ForumService.login(email, password);
//       const u = await ForumService.checkAuth();
//       setUser(u);
//       setAuthMode(null);

//       // loadPosts is triggered by the useEffect dependency [user]
//     } catch (err: any) {
//       alert(err.message || "Login failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSignUp = async () => {
//     if (!nickname.trim()) return alert("Nickname is required.");
//     setLoading(true);
//     try {
//       await ForumService.register(email, password, nickname);
//       setAuthMode("confirm");
//     } catch (err: any) {
//       alert(err.message || "Signup failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConfirm = async () => {
//     setLoading(true);
//     try {
//       await ForumService.confirmRegistration(email, code);
//       setAuthMode("login");
//       alert("Success! Please log in.");
//     } catch (err: any) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreatePost = async () => {
//     if (!user) return alert("Please log in.");
//     setLoading(true);
//     try {
//       await ForumService.createPost(newPostTitle, user);
//       setNewPostTitle("");
//       await loadPosts();
//     } catch (err) {
//       alert("Error creating post.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const enterAsGuest = async () => {
//     setIsGuest(true);
//   };

//   return (
//     <div className="min-h-screen flex flex-col bg-white text-gray-800">
//       <Header openInquiryDialog={openInquiryDialog} />

//       {/* AUTH OVERLAY (Modal) */}
//       <AnimatePresence>
//         {!user && !isGuest && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4"
//           >
//             <motion.div
//               initial={{ y: 40, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-10 border border-gray-100"
//             >
//               <div className="mb-8 text-center">
//                 <h2 className="text-2xl font-bold text-[#30718A] uppercase tracking-widest">
//                   {authMode === "login"
//                     ? "Sign In"
//                     : authMode === "signup"
//                       ? "Create Account"
//                       : "Verify Account"}
//                 </h2>
//                 <p className="text-gray-500 mt-2 text-sm leading-relaxed">
//                   {authMode === "login"
//                     ? "Welcome back to the community."
//                     : authMode === "signup"
//                       ? "Join the Step Ahead community today."
//                       : "Enter the code sent to your email."}
//                 </p>
//               </div>

//               <div className="space-y-4">
//                 {authMode === "signup" && (
//                   <input
//                     placeholder="Nickname"
//                     value={nickname}
//                     onChange={(e) => setNickname(e.target.value)}
//                     className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all"
//                   />
//                 )}
//                 {authMode !== "confirm" ? (
//                   <>
//                     <input
//                       placeholder="Email Address"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all"
//                     />
//                     <input
//                       type="password"
//                       placeholder="Password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all"
//                     />
//                   </>
//                 ) : (
//                   <input
//                     placeholder="6-digit code"
//                     value={code}
//                     onChange={(e) => setCode(e.target.value)}
//                     className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all text-center text-xl"
//                   />
//                 )}

//                 <button
//                   onClick={
//                     authMode === "login"
//                       ? handleLogin
//                       : authMode === "signup"
//                         ? handleSignUp
//                         : handleConfirm
//                   }
//                   disabled={loading}
//                   className="w-full py-4 bg-[#30718A] text-white rounded-xl font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-md uppercase tracking-widest text-sm"
//                 >
//                   {loading
//                     ? "Processing..."
//                     : authMode === "login"
//                       ? "Login"
//                       : authMode === "signup"
//                         ? "Sign Up"
//                         : "Verify"}
//                 </button>

//                 <div className="pt-4 flex flex-col gap-3 items-center">
//                   <button
//                     onClick={() =>
//                       setAuthMode(authMode === "login" ? "signup" : "login")
//                     }
//                     className="text-xs font-bold text-gray-500 hover:text-[#30718A] uppercase tracking-tighter"
//                   >
//                     {authMode === "login"
//                       ? "New here? Create Account"
//                       : "Have an account? Log In"}
//                   </button>
//                   <button
//                     onClick={enterAsGuest}
//                     className="text-xs font-bold text-[#30718A] uppercase tracking-widest opacity-70 hover:opacity-100"
//                   >
//                     Browse as Guest
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <main
//         className={`flex-grow py-20 bg-gray-50 transition-all duration-700 ${!user && !isGuest ? "blur-md" : "blur-0"}`}
//       >
//         <div className="max-w-4xl mx-auto px-6">
//           <div className="text-center mb-12">
//             <AnimatedHeading className="text-3xl font-bold text-[#30718A] mb-4 uppercase tracking-widest">
//               Step Ahead Community Forum
//             </AnimatedHeading>
//             <div className="flex items-center justify-center gap-4">
//               <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
//                 {user ? `Welcome, ${user.name}` : "Guest Mode"}
//               </span>
//               {user ? (
//                 <button
//                   onClick={() => {
//                     ForumService.logout();
//                     setUser(null);
//                     setIsGuest(false);
//                     setAuthMode("login");
//                   }}
//                   className="text-[10px] font-bold text-red-500 uppercase tracking-widest border border-red-200 px-2 py-1 rounded hover:bg-red-50"
//                 >
//                   Logout
//                 </button>
//               ) : (
//                 <button
//                   onClick={() => setIsGuest(false)}
//                   className="bg-[#30718A] text-white px-4 py-2 rounded-xl text-xs font-bold"
//                 >
//                   Login
//                 </button>
//               )}
//             </div>
//             <motion.div
//               className="w-20 h-1 bg-[#30718A] mx-auto mt-4"
//               initial={{ width: 0 }}
//               whileInView={{ width: 80 }}
//               transition={{ duration: 0.8 }}
//             />
//           </div>

//           {/* Post Creation Box */}
//           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
//             <h3 className="text-sm font-bold text-[#1D3557] mb-4 uppercase tracking-widest">
//               Start a Conversation
//             </h3>
//             <textarea
//               value={newPostTitle}
//               onChange={(e) => setNewPostTitle(e.target.value)}
//               disabled={!user}
//               rows={3}
//               className="w-full text-lg p-4 bg-gray-50 rounded-xl outline-none mb-4 placeholder:text-gray-300 border border-transparent focus:border-gray-200 transition-all disabled:bg-white"
//               placeholder={
//                 user
//                   ? "What would you like to discuss today?"
//                   : "Sign in to share your thoughts with the community..."
//               }
//             />
//             {user && (
//               <button
//                 onClick={handleCreatePost}
//                 disabled={loading || !newPostTitle.trim()}
//                 className="bg-[#30718A] text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-30 uppercase tracking-widest text-xs"
//               >
//                 Post to Forum
//               </button>
//             )}
//           </div>

//           {/* Forum Feed */}
//           <div className="space-y-8">
//             {posts.map((post) => (
//               <PostCard
//                 key={post.post_id}
//                 post={post}
//                 user={user}
//                 openAuth={() => setIsGuest(false)}
//               />
//             ))}
//           </div>
//         </div>
//       </main>

//       <Footer openInquiryDialog={openInquiryDialog} />
//       <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
//     </div>
//   );
// }

// function PostCard({ post, user, openAuth }: any) {
//   const [isOpen, setIsOpen] = useState(false);
//   const [comments, setComments] = useState<any[]>([]);
//   const [commentText, setCommentText] = useState("");

//   const fetchComments = useCallback(async () => {
//     const data = await ForumService.getComments(post.post_id);
//     setComments(data);
//     if (data.length > 0) setIsOpen(true);
//   }, [post.post_id]);

//   useEffect(() => {
//     fetchComments();
//   }, [fetchComments]);

//   const handleAddComment = async () => {
//     if (!commentText.trim() || !user) return;
//     const c = await ForumService.addComment(post.post_id, commentText, user);
//     setComments([...comments, c]);
//     setCommentText("");
//   };

//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//       <div className="p-8">
//         <h3 className="text-xl font-bold text-[#1D3557] leading-relaxed mb-4">
//           {post.title}
//         </h3>
//         <div className="flex items-center gap-3">
//           <div className="w-8 h-8 rounded-full bg-[#30718A]/10 flex items-center justify-center text-xs font-bold text-[#30718A] uppercase">
//             {post.user_name?.charAt(0)}
//           </div>
//           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
//             {post.user_name} • {new Date(post.timestamp).toLocaleString()}
//           </div>
//         </div>

//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="mt-6 text-[10px] font-bold text-[#30718A] uppercase tracking-widest border-b border-[#30718A]/20 pb-1 hover:border-[#30718A]"
//         >
//           {isOpen ? "Close Discussion" : `View Discussion (${comments.length})`}
//         </button>

//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               initial={{ height: 0, opacity: 0 }}
//               animate={{ height: "auto", opacity: 1 }}
//               exit={{ height: 0, opacity: 0 }}
//               className="mt-6 pt-6 border-t border-gray-50"
//             >
//               <div className="space-y-4 mb-6">
//                 {comments.map((c) => (
//                   <div
//                     key={c.comment_id}
//                     className="bg-gray-50 p-4 rounded-xl border border-gray-100"
//                   >
//                     <p className="text-sm text-gray-700 leading-relaxed">
//                       {c.content}
//                     </p>
//                     <span className="text-[9px] font-bold text-[#30718A] mt-2 block uppercase tracking-widest">
//                       — {c.user_name}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               {user ? (
//                 <div className="flex gap-2 bg-gray-50 p-2 rounded-xl border border-gray-100">
//                   <input
//                     value={commentText}
//                     onChange={(e) => setCommentText(e.target.value)}
//                     className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-gray-400"
//                     placeholder="Write a reply..."
//                   />
//                   <button
//                     onClick={handleAddComment}
//                     className="bg-[#1D3557] text-white px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-[#30718A] transition-colors"
//                   >
//                     Reply
//                   </button>
//                 </div>
//               ) : (
//                 <div className="bg-[#30718A]/5 p-6 rounded-[1.5rem] text-center border border-[#30718A]/10">
//                   <p className="text-xs font-bold text-slate-500 mb-3">
//                     Join the conversation to reply
//                   </p>
//                   <button
//                     onClick={openAuth}
//                     className="text-xs font-black text-[#30718A] uppercase tracking-widest border-b-2 border-[#30718A]"
//                   >
//                     Log In or Sign Up
//                   </button>
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ForumService } from "../../../lib/ForumService";

import Header from "../components/Header";
import Footer from "../components/Footer";
import InquiryDialog from "../components/InquiryDialog";
import AnimatedHeading from "../components/AnimatedHeading";

export default function ForumPage() {
  const [user, setUser] = useState<any>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [authMode, setAuthMode] = useState<
    "login" | "signup" | "confirm" | null
  >("login");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const openInquiryDialog = () => setIsDialogOpen(true);
  const closeInquiryDialog = () => setIsDialogOpen(false);

  const loadPosts = useCallback(async () => {
    try {
      const data = await ForumService.getPosts();
      setPosts(data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    }
  }, []);

  // 1. Initial Auth Check
  useEffect(() => {
    ForumService.checkAuth().then((u) => {
      if (u) {
        setUser(u);
        setAuthMode(null);
      }
    });
  }, []);

  // 2. Load Posts when access is granted
  useEffect(() => {
    if (user || isGuest) {
      loadPosts();
    }
  }, [user, isGuest, loadPosts]);

  const handleLogin = async () => {
    if (!email || password.length < 6)
      return alert("Valid email and password required.");
    setLoading(true);
    try {
      await ForumService.login(email, password);
      const u = await ForumService.checkAuth();
      setUser(u);
      setAuthMode(null);
    } catch (err: any) {
      alert(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!nickname.trim()) return alert("Nickname is required.");
    setLoading(true);
    try {
      await ForumService.register(email, password, nickname);
      setAuthMode("confirm");
    } catch (err: any) {
      alert(err.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await ForumService.confirmRegistration(email, code);
      setAuthMode("login");
      alert("Success! Please log in.");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await ForumService.logout();
    } finally {
      setUser(null);
      setIsGuest(false);
      setAuthMode("login");
      setPosts([]);
    }
  };

  const handleCreatePost = async () => {
    if (!user) return alert("Please log in.");
    setLoading(true);
    try {
      await ForumService.createPost(newPostTitle, user);
      setNewPostTitle("");
      await loadPosts();
    } catch (err) {
      alert("Error creating post.");
    } finally {
      setLoading(false);
    }
  };

  const enterAsGuest = () => {
    setIsGuest(true);
    setAuthMode(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header openInquiryDialog={openInquiryDialog} />

      <AnimatePresence>
        {!user && !isGuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-10 border border-gray-100"
            >
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-[#30718A] uppercase tracking-widest">
                  {authMode === "login"
                    ? "Sign In"
                    : authMode === "signup"
                      ? "Create Account"
                      : "Verify Account"}
                </h2>
                <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                  {authMode === "login"
                    ? "Welcome back to the community."
                    : authMode === "signup"
                      ? "Join the Step Ahead community today."
                      : "Enter the code sent to your email."}
                </p>
              </div>

              <div className="space-y-4">
                {authMode === "signup" && (
                  <input
                    placeholder="Username"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all"
                  />
                )}
                {authMode !== "confirm" ? (
                  <>
                    <input
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all"
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all"
                    />
                  </>
                ) : (
                  <input
                    placeholder="6-digit code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full p-4 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-[#30718A] transition-all text-center text-xl"
                  />
                )}

                <button
                  onClick={
                    authMode === "login"
                      ? handleLogin
                      : authMode === "signup"
                        ? handleSignUp
                        : handleConfirm
                  }
                  disabled={loading}
                  className="w-full py-4 bg-[#30718A] text-white rounded-xl font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-md uppercase tracking-widest text-sm cursor-pointer"
                >
                  {loading
                    ? "Processing..."
                    : authMode === "login"
                      ? "Login"
                      : authMode === "signup"
                        ? "Sign Up"
                        : "Verify"}
                </button>

                <div className="pt-4 flex flex-col gap-3 items-center">
                  <button
                    onClick={() =>
                      setAuthMode(authMode === "login" ? "signup" : "login")
                    }
                    className="text-xs font-bold text-gray-500 hover:text-[#30718A] uppercase tracking-tighter cursor-pointer"
                  >
                    {authMode === "login"
                      ? "New here? Create Account"
                      : "Have an account? Log In"}
                  </button>
                  <button
                    onClick={enterAsGuest}
                    className="text-xs font-bold text-[#30718A] uppercase tracking-widest opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    Browse as Guest
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main
        className={`flex-grow py-20 bg-gray-50 transition-all duration-700 ${!user && !isGuest ? "blur-md" : "blur-0"}`}
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <AnimatedHeading className="text-3xl font-bold text-[#30718A] mb-4 uppercase tracking-widest">
              Step Ahead Sri Lanka Community Forum
            </AnimatedHeading>
            <div className="flex items-center justify-center gap-4">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                {user ? `Welcome, ${user.name}` : "Guest Mode"}
              </span>
              {user ? (
                <button
                  onClick={handleLogout}
                  className="text-[10px] font-bold text-red-500 uppercase tracking-widest border border-red-200 px-2 py-1 rounded hover:bg-red-50 cursor-pointer"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsGuest(false);
                    setAuthMode("login");
                  }}
                  className="bg-[#30718A] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Login
                </button>
              )}
            </div>
            <motion.div
              className="w-20 h-1 bg-[#30718A] mx-auto mt-4"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8 }}
            />
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
            <h3 className="text-sm font-bold text-[#1D3557] mb-4 uppercase tracking-widest">
              Start a Conversation
            </h3>
            <textarea
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              disabled={!user}
              rows={3}
              className="w-full text-lg p-4 bg-gray-50 rounded-xl outline-none mb-4 placeholder:text-gray-300 border border-transparent focus:border-gray-200 transition-all disabled:bg-white"
              placeholder={
                user
                  ? "What would you like to discuss today?"
                  : "Sign in to share your thoughts with the community..."
              }
            />
            {user && (
              <button
                onClick={handleCreatePost}
                disabled={loading || !newPostTitle.trim()}
                className="bg-[#30718A] text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-30 uppercase tracking-widest text-xs cursor-pointer"
              >
                Post to Forum
              </button>
            )}
          </div>

          <div className="space-y-8">
            {posts.map((post) => (
              <PostCard
                key={post.post_id}
                post={post}
                user={user}
                openAuth={() => {
                  setIsGuest(false);
                  setAuthMode("login");
                }}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer openInquiryDialog={openInquiryDialog} />
      <InquiryDialog isOpen={isDialogOpen} onClose={closeInquiryDialog} />
    </div>
  );
}

// PostCard remains the same as in your original code
function PostCard({ post, user, openAuth }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState("");

  const fetchComments = useCallback(async () => {
    try {
      const data = await ForumService.getComments(post.post_id);
      setComments(data);
    } catch (err) {
      console.error("Error fetching comments", err);
    }
  }, [post.post_id]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleAddComment = async () => {
    if (!commentText.trim() || !user) return;
    const c = await ForumService.addComment(post.post_id, commentText, user);
    setComments([...comments, c]);
    setCommentText("");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-8">
        <h3 className="text-xl font-bold text-[#1D3557] leading-relaxed mb-4">
          {post.title}
        </h3>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#30718A]/10 flex items-center justify-center text-xs font-bold text-[#30718A] uppercase">
            {post.user_name?.charAt(0)}
          </div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {post.user_name} • {new Date(post.timestamp).toLocaleString()}
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mt-6 text-[10px] font-bold text-[#30718A] uppercase tracking-widest border-b border-[#30718A]/20 pb-1 hover:border-[#30718A] cursor-pointer"
        >
          {isOpen ? "Close Discussion" : `View Discussion (${comments.length})`}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-6 pt-6 border-t border-gray-50 overflow-hidden"
            >
              <div className="space-y-4 mb-6">
                {comments.map((c) => (
                  <div
                    key={c.comment_id}
                    className="bg-gray-50 p-4 rounded-xl border border-gray-100"
                  >
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {c.content}
                    </p>
                    <span className="text-[9px] font-bold text-[#30718A] mt-2 block uppercase tracking-widest">
                      — {c.user_name}
                    </span>
                  </div>
                ))}
              </div>

              {user ? (
                <div className="flex gap-2 bg-gray-50 p-2 rounded-xl border border-gray-100">
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-gray-400"
                    placeholder="Write a reply..."
                  />
                  <button
                    onClick={handleAddComment}
                    className="bg-[#1D3557] text-white px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-[#30718A] transition-colors cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              ) : (
                <div className="bg-[#30718A]/5 p-6 rounded-[1.5rem] text-center border border-[#30718A]/10">
                  <p className="text-xs font-bold text-slate-500 mb-3">
                    Join the conversation to reply
                  </p>
                  <button
                    onClick={openAuth}
                    className="text-xs font-black text-[#30718A] uppercase tracking-widest border-b-2 border-[#30718A] cursor-pointer"
                  >
                    Log In or Sign Up
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
