'use client';

import { useRef, useState } from 'react';
import { db } from '../../../firebase/clientApp';
import { addDoc, collection } from 'firebase/firestore';
import { CirclePlus } from 'lucide-react';
import useSound from 'use-sound';

import { useModelContext, Model } from '../contexts/modelContext';
import { useColorContext } from '../contexts/colorContext';

export default function DialogueBox()  {

    const [playSound] = useSound('/sounds/Confirm.wav', { volume: 0.50})
    const [playHide] = useSound('/sounds/Hide.wav', {volume: 0.50})

    // Get all the final model parts and color for saving the model
    const { hairNode, headNode, bodyNode, noseNode, eyeNode, mouthNode, eyePosition, mouthPosition, nosePosition, hairPosition} = useModelContext();
    const { color } = useColorContext();

    // DialogRef for referencing the modal
    const dialogRef = useRef<HTMLDialogElement | null>(null);

    // States to track the user input and actions in the modal
    const [glbName, setGlbName] = useState('');
    const [glbMessage, setGlbMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Firestore database ModelArchive Ref
    const archiveRef = collection(db, "ModelArchive");

    // helper function for when user submits their model
    const submitDoc = async (e: React.FormEvent) => {
        const finalModel : Model = {hairNode, headNode, bodyNode, noseNode, eyeNode, mouthNode, eyePosition, mouthPosition, nosePosition, hairPosition}
        const newDoc = {
            glbName: glbName,
            glbMessage: glbMessage,
            model: {...finalModel},
            color: {...color},
        }
        e.preventDefault();
        setLoading(true);

        try{
            await addDoc(archiveRef, newDoc);
            dialogRef.current?.close();
        }
        catch (e){
            console.error("Error adding doc:", e);
        }
        finally{
            setLoading(false);
            setGlbName('');
            setGlbMessage('');
        }
    };

    const onButtonClick = () => {
      playSound();
      dialogRef.current?.showModal();
    }

    const onCancelClick = () => {
      playHide();
      dialogRef.current?.close();
    }


  return (
    <>
    {/* Think Ijust ripped this html because I thought my own form looked awful */}
      <dialog
        ref={dialogRef}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   rounded-2xl p-6 bg-white shadow-2xl w-11/12 sm:w-2/5"
      >
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Now... Name Your Wee!</h2>

        <form onSubmit={submitDoc} className="space-y-4">
          <input
            value={glbName}
            onChange={(e) => setGlbName(e.target.value)}
            placeholder="Your wee's name"
            className="w-full text-lg py-2 px-4 bg-gray-100 
                       border border-gray-300 rounded-lg focus:ring-2 
                       focus:ring-blue-500 focus:border-blue-500"
          />

          <textarea
            value={glbMessage}
            onChange={(e) => setGlbMessage(e.target.value)}
            placeholder="Leave a note"
            rows={4}
            className="w-full text-lg py-2 px-4 bg-gray-100 
                       border border-gray-300 rounded-lg resize-none 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => onCancelClick()}
              className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 
                         hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white 
                         hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Uploading...' : 'Save Wee'}
            </button>
          </div>
        </form>
      </dialog>

      <div className="flex flex-wrap justify-center items-center w-full h-1/6">
        <button
          className="flex w-2/3 h-2/3 sm:text-base md:text-xl lg:text-3xl px-6 py-3 border-5 border-sky-950 bg-green-600 text-white rounded-3xl
                    hover:bg-green-700 items-center justify-center gap-4"
          onClick={() => onButtonClick()}
        >
          Confirm
          <CirclePlus/>
        </button>
      </div>
    </>
  );
}
