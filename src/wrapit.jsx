import React, { useState, useEffect } from "react";
import { X, Plus, Trash2, Edit2, Save, Check } from "lucide-react";

export default function WrapIt() {
  const colors = [
    "#FDD7E4",
    "#B8D4F1",
    "#FFF4D4",
    "#D4F1D4",
    "#E8D4F1",
    "#D4E8F1",
    "#FFE8D4",
    "#D4F1E8",
  ];

  // Initialize state from localStorage if it exists, otherwise use defaults
  const [friends, setFriends] = useState(() => {
    const savedData = localStorage.getItem("wrapit-data");
    if (savedData) {
      return JSON.parse(savedData);
    }
    return [
      {
        id: 1,
        name: "Sarah",
        color: "#FDD7E4",
        giftIdeas: [
          {
            id: 1,
            title: "Ceramic Mug",
            image: "🎨",
            chips: ["handmade", "$35"],
          },
          {
            id: 2,
            title: "Plant for desk",
            image: "🌱",
            chips: ["monstera", "aesthetic"],
          },
        ],
      },
    ];
  });

  // Save to localStorage whenever friends state changes
  useEffect(() => {
    localStorage.setItem("wrapit-data", JSON.stringify(friends));
  }, [friends]);

  const [selectedFriend, setSelectedFriend] = useState(null);
  const [editingFriendId, setEditingFriendId] = useState(null);
  const [editingFriendName, setEditingFriendName] = useState("");
  const [editingGiftId, setEditingGiftId] = useState(null);
  const [editingGiftTitle, setEditingGiftTitle] = useState("");
  const [editingGiftEmoji, setEditingGiftEmoji] = useState("");

  const [newFriendName, setNewFriendName] = useState("");
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [newGiftTitle, setNewGiftTitle] = useState("");
  const [newGiftEmoji, setNewGiftEmoji] = useState("🎁");
  const [newChip, setNewChip] = useState("");

  // --- Friend Management ---
  const addFriend = () => {
    if (!newFriendName.trim()) return;
    const newFriend = {
      id: Date.now(),
      name: newFriendName,
      color: colors[friends.length % colors.length],
      giftIdeas: [],
    };
    setFriends([...friends, newFriend]);
    setNewFriendName("");
    setShowAddFriend(false);
  };

  const deleteFriend = (friendId, e) => {
    e.stopPropagation(); // Prevent opening the vault when clicking delete
    if (
      window.confirm(
        "Are you sure you want to delete this friend and all their gifts?"
      )
    ) {
      setFriends(friends.filter((f) => f.id !== friendId));
      if (selectedFriend?.id === friendId) setSelectedFriend(null);
    }
  };

  const startEditingFriend = (friend, e) => {
    e.stopPropagation();
    setEditingFriendId(friend.id);
    setEditingFriendName(friend.name);
  };

  const saveFriendName = (friendId, e) => {
    e.stopPropagation();
    if (!editingFriendName.trim()) return;
    const updatedFriends = friends.map((friend) =>
      friend.id === friendId ? { ...friend, name: editingFriendName } : friend
    );
    setFriends(updatedFriends);
    if (selectedFriend?.id === friendId) {
      setSelectedFriend({ ...selectedFriend, name: editingFriendName });
    }
    setEditingFriendId(null);
  };

  // --- Gift Management ---
  const addGiftIdea = (friendId) => {
    if (!newGiftTitle.trim()) return;

    const chips = newChip.trim() ? [newChip.trim()] : [];
    const updatedFriends = friends.map((friend) => {
      if (friend.id === friendId) {
        return {
          ...friend,
          giftIdeas: [
            ...friend.giftIdeas,
            {
              id: Date.now(),
              title: newGiftTitle,
              image: newGiftEmoji,
              chips: chips,
            },
          ],
        };
      }
      return friend;
    });

    setFriends(updatedFriends);
    setSelectedFriend(updatedFriends.find((f) => f.id === friendId));
    setNewGiftTitle("");
    setNewGiftEmoji("🎁");
    setNewChip("");
  };

  const deleteGift = (friendId, giftId) => {
    const updatedFriends = friends.map((friend) => {
      if (friend.id === friendId) {
        return {
          ...friend,
          giftIdeas: friend.giftIdeas.filter((gift) => gift.id !== giftId),
        };
      }
      return friend;
    });
    setFriends(updatedFriends);
    setSelectedFriend(updatedFriends.find((f) => f.id === friendId));
  };

  const startEditingGift = (gift) => {
    setEditingGiftId(gift.id);
    setEditingGiftTitle(gift.title);
    setEditingGiftEmoji(gift.image);
  };

  const saveGift = (friendId, giftId) => {
    if (!editingGiftTitle.trim()) return;
    const updatedFriends = friends.map((friend) => {
      if (friend.id === friendId) {
        return {
          ...friend,
          giftIdeas: friend.giftIdeas.map((gift) =>
            gift.id === giftId
              ? { ...gift, title: editingGiftTitle, image: editingGiftEmoji }
              : gift
          ),
        };
      }
      return friend;
    });
    setFriends(updatedFriends);
    setSelectedFriend(updatedFriends.find((f) => f.id === friendId));
    setEditingGiftId(null);
  };

  const deleteChip = (friendId, giftId, chipIndex) => {
    const updatedFriends = friends.map((friend) => {
      if (friend.id === friendId) {
        return {
          ...friend,
          giftIdeas: friend.giftIdeas.map((gift) =>
            gift.id === giftId
              ? {
                  ...gift,
                  chips: gift.chips.filter((_, idx) => idx !== chipIndex),
                }
              : gift
          ),
        };
      }
      return friend;
    });
    setFriends(updatedFriends);
    setSelectedFriend(updatedFriends.find((f) => f.id === friendId));
  };

  return (
    <div className="wrapit-container">
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .wrapit-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #FAF8F3 0%, #F5EBE0 50%, #EFE0D5 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 40px 20px;
          position: relative;
          overflow-x: hidden;
        }
        .wrapit-container::before {
          content: ''; position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,.03) 2px, rgba(255,255,255,.03) 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,.03) 2px, rgba(255,255,255,.03) 4px);
          pointer-events: none; z-index: 0;
        }
        .wrapit-content { position: relative; z-index: 1; max-width: 1400px; margin: 0 auto; }
        .wrapit-header { text-align: center; margin-bottom: 60px; }
        .wrapit-title { font-size: 3.5rem; font-weight: 300; color: #8B6B47; margin-bottom: 10px; font-family: 'Georgia', serif; }
        .wrapit-subtitle { font-size: 1rem; color: #A0826D; font-weight: 300; }
       
        .friends-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px; margin-bottom: 40px; }
        .friend-card {
          background-color: var(--friend-color); padding: 35px 25px; border-radius: 12px;
          box-shadow: 0 8px 16px rgba(0,0,0,0.08); transition: all 0.3s ease;
          border: 1px solid rgba(255,255,255,0.8); position: relative; cursor: pointer;
        }
        .friend-card:hover { transform: translateY(-5px); box-shadow: 0 12px 24px rgba(0,0,0,0.12); }
        .friend-actions { position: absolute; top: 15px; right: 15px; display: flex; gap: 8px; opacity: 0; transition: opacity 0.3s; }
        .friend-card:hover .friend-actions { opacity: 1; }
        .action-btn { background: rgba(255,255,255,0.7); border: none; padding: 6px; border-radius: 6px; cursor: pointer; color: #8B6B47; display: flex; align-items: center; }
        .action-btn:hover { background: white; color: #5D4B3F; }
        .action-btn.delete:hover { color: #E74C3C; }
       
        .friend-name { font-size: 1.8rem; font-weight: 600; color: #5D4B3F; margin-bottom: 12px; font-family: 'Georgia', serif; }
        .friend-name-input { font-size: 1.5rem; width: 100%; padding: 5px; margin-bottom: 10px; border: 1px solid #8B6B47; border-radius: 4px; }
        .gift-count { font-size: 0.9rem; color: #8B6B47; margin-bottom: 20px; }
       
        .add-friend-card {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          border: 2px dashed #A0826D; background: transparent; padding: 35px 25px; border-radius: 12px; cursor: pointer; transition: all 0.3s ease;
        }
        .add-friend-card:hover { background: rgba(255,255,255,0.3); border-color: #8B6B47; }
        .add-friend-input { width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #8B6B47; border-radius: 6px; }
       
        /* Modal Styles */
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; backdrop-filter: blur(4px); }
        .vault-modal { background: white; border-radius: 16px; max-width: 700px; width: 90%; max-height: 90vh; overflow-y: auto; display: flex; flex-direction: column; }
        .vault-header { padding: 30px; border-bottom: 2px solid #f5ebe0; display: flex; justify-content: space-between; align-items: center; background: #faf8f3; }
        .vault-title { font-size: 2rem; font-weight: 600; color: #5D4B3F; font-family: 'Georgia', serif; }
        .close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #8B6B47; padding: 5px; }
        .vault-content { padding: 30px; flex: 1; }
       
        /* Gift Styles */
        .gift-ideas-list { display: flex; flex-direction: column; gap: 20px; margin-bottom: 30px; }
        .gift-card { background: #faf8f3; border: 2px solid #e8d7c8; border-radius: 12px; padding: 20px; position: relative; transition: all 0.3s ease; }
        .gift-card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 15px; margin-bottom: 15px; }
        .gift-emoji { font-size: 2.5rem; min-width: 60px; text-align: center; }
        .gift-info { flex: 1; }
        .gift-title { font-size: 1.2rem; font-weight: 600; color: #5D4B3F; margin-bottom: 5px; }
        .gift-actions { display: flex; gap: 10px; }
        .icon-btn { background: none; border: none; color: #D4A574; cursor: pointer; padding: 5px; }
        .icon-btn:hover { color: #8B6B47; }
        .icon-btn.delete:hover { color: #E74C3C; }
       
        .gift-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
        .chip { background: white; border: 1px solid #D4A574; padding: 5px 12px; border-radius: 20px; font-size: 0.85rem; color: #5D4B3F; display: flex; align-items: center; gap: 6px; }
        .delete-chip { border: none; background: none; cursor: pointer; color: #E74C3C; font-size: 14px; padding: 0; display: flex; align-items: center; }
       
        .add-gift-section { background: rgba(139,107,71,0.05); border: 2px dashed #D4A574; border-radius: 12px; padding: 20px; margin-top: 20px; }
        .input-group { display: flex; gap: 8px; margin-bottom: 10px; }
        .gift-input { flex: 1; padding: 10px; border: 1px solid #D4A574; border-radius: 8px; font-size: 0.95rem; }
        .emoji-input { width: 60px; padding: 10px; border: 1px solid #D4A574; border-radius: 8px; font-size: 1.5rem; text-align: center; }
        .add-btn { background: #8B6B47; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
      `}</style>

      <div className="wrapit-content">
        <div className="wrapit-header">
          <h1 className="wrapit-title">🎁 WrapIt</h1>
          <p className="wrapit-subtitle">
            Organize Gift Ideas for Everyone You Love
          </p>
        </div>

        <div className="friends-grid">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="friend-card"
              style={{ "--friend-color": friend.color }}
              onClick={() => setSelectedFriend(friend)}
            >
              <div className="friend-actions">
                {editingFriendId === friend.id ? (
                  <button
                    className="action-btn"
                    onClick={(e) => saveFriendName(friend.id, e)}
                  >
                    <Check size={16} />
                  </button>
                ) : (
                  <button
                    className="action-btn"
                    onClick={(e) => startEditingFriend(friend, e)}
                  >
                    <Edit2 size={16} />
                  </button>
                )}
                <button
                  className="action-btn delete"
                  onClick={(e) => deleteFriend(friend.id, e)}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {editingFriendId === friend.id ? (
                <input
                  type="text"
                  className="friend-name-input"
                  value={editingFriendName}
                  onChange={(e) => setEditingFriendName(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  onKeyPress={(e) =>
                    e.key === "Enter" && saveFriendName(friend.id, e)
                  }
                  autoFocus
                />
              ) : (
                <h2 className="friend-name">{friend.name}</h2>
              )}

              <div className="gift-count">
                {friend.giftIdeas.length} gift idea
                {friend.giftIdeas.length !== 1 ? "s" : ""}
              </div>
            </div>
          ))}

          {/* Add Friend Card */}
          <div className="add-friend-card">
            {showAddFriend ? (
              <div style={{ width: "100%" }}>
                <input
                  type="text"
                  className="add-friend-input"
                  placeholder="Friend's Name"
                  value={newFriendName}
                  onChange={(e) => setNewFriendName(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addFriend()}
                  autoFocus
                />
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    className="add-btn"
                    onClick={addFriend}
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    Save
                  </button>
                  <button
                    className="add-btn"
                    onClick={() => setShowAddFriend(false)}
                    style={{
                      background: "#ccc",
                      flex: 1,
                      justifyContent: "center",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setShowAddFriend(true)}
                style={{
                  textAlign: "center",
                  color: "#8B6B47",
                  fontWeight: "bold",
                }}
              >
                <Plus size={32} style={{ margin: "0 auto 10px" }} />
                Add New Friend
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Vault Modal */}
      {selectedFriend && (
        <div className="modal-overlay" onClick={() => setSelectedFriend(null)}>
          <div className="vault-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vault-header">
              <h2 className="vault-title">
                {selectedFriend.name}'s Gift Vault
              </h2>
              <button
                className="close-btn"
                onClick={() => setSelectedFriend(null)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="vault-content">
              {selectedFriend.giftIdeas.length > 0 && (
                <div className="gift-ideas-list">
                  {selectedFriend.giftIdeas.map((gift) => (
                    <div key={gift.id} className="gift-card">
                      <div className="gift-card-top">
                        {editingGiftId === gift.id ? (
                          <>
                            <input
                              className="emoji-input"
                              value={editingGiftEmoji}
                              onChange={(e) =>
                                setEditingGiftEmoji(e.target.value)
                              }
                            />
                            <div className="gift-info">
                              <input
                                className="gift-input"
                                value={editingGiftTitle}
                                onChange={(e) =>
                                  setEditingGiftTitle(e.target.value)
                                }
                              />
                            </div>
                            <div className="gift-actions">
                              <button
                                className="icon-btn"
                                onClick={() =>
                                  saveGift(selectedFriend.id, gift.id)
                                }
                              >
                                <Save size={18} />
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="gift-emoji">{gift.image}</div>
                            <div className="gift-info">
                              <h3 className="gift-title">{gift.title}</h3>
                            </div>
                            <div className="gift-actions">
                              <button
                                className="icon-btn"
                                onClick={() => startEditingGift(gift)}
                              >
                                <Edit2 size={18} />
                              </button>
                              <button
                                className="icon-btn delete"
                                onClick={() =>
                                  deleteGift(selectedFriend.id, gift.id)
                                }
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                      {gift.chips.length > 0 && (
                        <div className="gift-chips">
                          {gift.chips.map((chip, idx) => (
                            <div key={idx} className="chip">
                              {chip}
                              <button
                                className="delete-chip"
                                onClick={() =>
                                  deleteChip(selectedFriend.id, gift.id, idx)
                                }
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Add Gift Section */}
              <div className="add-gift-section">
                <h4 style={{ marginBottom: "15px", color: "#8B6B47" }}>
                  Add a New Gift Idea
                </h4>
                <div className="input-group">
                  <input
                    type="text"
                    className="gift-input"
                    placeholder="What's the gift?"
                    value={newGiftTitle}
                    onChange={(e) => setNewGiftTitle(e.target.value)}
                  />
                  <input
                    type="text"
                    className="emoji-input"
                    placeholder="🎁"
                    maxLength="2"
                    value={newGiftEmoji}
                    onChange={(e) => setNewGiftEmoji(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    className="gift-input"
                    placeholder="Add a tag (price, link...)"
                    value={newChip}
                    onChange={(e) => setNewChip(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === "Enter" && addGiftIdea(selectedFriend.id)
                    }
                  />
                  <button
                    className="add-btn"
                    onClick={() => addGiftIdea(selectedFriend.id)}
                  >
                    <Plus size={16} /> Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
