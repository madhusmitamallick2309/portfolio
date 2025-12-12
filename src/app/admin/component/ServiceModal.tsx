"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ServiceModal({ onClose, onSave, editService }: any) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("");

  useEffect(() => {
    if (editService) {
      setTitle(editService.title);
      setDescription(editService.description);
      setIcon(editService.icon);
    }
  }, [editService]);

  const handleSave = () => {
    if (!title || !description) return;
    onSave({
      id: editService ? editService.id : Date.now(),
      title,
      description,
      icon: icon || "⚙️",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-xl font-semibold mb-4">
          {editService ? "Edit Service" : "Add New Service"}
        </h2>
        <input
          placeholder="Title"
          className="w-full p-2 mb-3 rounded border dark:bg-gray-700"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 mb-3 rounded border dark:bg-gray-700"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          placeholder="Icon (emoji or image URL)"
          className="w-full p-2 mb-3 rounded border dark:bg-gray-700"
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
        />
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-3 py-1 rounded bg-gray-500 text-white">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-500"
          >
            Save
          </button>
        </div>
      </motion.div>
    </div>
  );
}
