'use client';

import React, { useState } from 'react';
import { useFunnel } from '@/lib/store';
import { Modal } from '@/components/ui/Modal';
import { Product, CurrencyType, GoogleDriveFile } from '@/types/funnel';
import { 
  Package, 
  Plus, 
  Trash2, 
  ArrowRight, 
  FileCheck, 
  HardDrive, 
  Search, 
  Check, 
  ExternalLink,
  Loader2,
  Sparkles
} from 'lucide-react';
import { driveService } from '@/lib/googleWorkspace';

interface NewProductModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  productToEdit?: Product | null;
}

interface ProductFormInnerProps {
  productToEdit?: Product | null;
  onClose: () => void;
}

const ProductFormInner: React.FC<ProductFormInnerProps> = ({ productToEdit, onClose }) => {
  const { addProduct, updateProduct, funnels } = useFunnel();

  const [name, setName] = useState(productToEdit?.name || '');
  const [description, setDescription] = useState(productToEdit?.description || '');
  const [price, setPrice] = useState<number>(productToEdit?.price || 25000);
  const [currency, setCurrency] = useState<CurrencyType>(productToEdit?.currency || 'FCFA');
  const [paymentType, setPaymentType] = useState<Product['paymentType']>(productToEdit?.paymentType || 'one_time');
  const [image, setImage] = useState(productToEdit?.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80');
  const [funnelId, setFunnelId] = useState(productToEdit?.funnelId || '');
  const [features, setFeatures] = useState<string[]>(
    productToEdit?.features || ['Accès immédiat', 'Paiement sécurisé Mobile Money', 'Support WhatsApp VIP']
  );
  const [newFeature, setNewFeature] = useState('');

  // Google Drive Digital Delivery
  const [isDigitalDelivery, setIsDigitalDelivery] = useState<boolean>(Boolean(productToEdit?.driveFileId));
  const [selectedDriveFile, setSelectedDriveFile] = useState<GoogleDriveFile | null>(
    productToEdit?.driveFileId ? {
      id: productToEdit.driveFileId,
      name: productToEdit.driveFileName || 'Fichier Google Drive',
      mimeType: productToEdit.driveFileType || 'application/octet-stream',
      webViewLink: productToEdit.driveFileUrl,
      size: productToEdit.driveFileSize ? String(productToEdit.driveFileSize) : undefined
    } : null
  );
  const [driveFilesList, setDriveFilesList] = useState<GoogleDriveFile[]>([]);
  const [isLoadingDriveFiles, setIsLoadingDriveFiles] = useState(false);
  const [driveSearch, setDriveSearch] = useState('');
  const [showDrivePicker, setShowDrivePicker] = useState(false);

  // Load drive files on demand
  const handleOpenDrivePicker = async () => {
    setShowDrivePicker(true);
    if (driveFilesList.length === 0) {
      setIsLoadingDriveFiles(true);
      try {
        const files = await driveService.listFiles();
        setDriveFilesList(files);
      } catch (e) {
        console.error('Error fetching drive files:', e);
      } finally {
        setIsLoadingDriveFiles(false);
      }
    }
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (idx: number) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const productPayload: any = {
      name,
      description,
      price,
      currency,
      paymentType,
      image,
      funnelId: funnelId || undefined,
      features,
      driveFileId: isDigitalDelivery && selectedDriveFile ? selectedDriveFile.id : undefined,
      driveFileName: isDigitalDelivery && selectedDriveFile ? selectedDriveFile.name : undefined,
      driveFileUrl: isDigitalDelivery && selectedDriveFile ? selectedDriveFile.webViewLink : undefined,
      driveFileType: isDigitalDelivery && selectedDriveFile ? selectedDriveFile.mimeType : undefined,
      driveFileSize: isDigitalDelivery && selectedDriveFile?.size ? Number(selectedDriveFile.size) : undefined,
      driveThumbnailUrl: isDigitalDelivery && selectedDriveFile?.thumbnailLink ? selectedDriveFile.thumbnailLink : undefined
    };

    if (productToEdit) {
      updateProduct(productToEdit.id, productPayload);
    } else {
      addProduct(productPayload);
    }

    onClose();
  };

  const filteredDriveFiles = driveFilesList.filter(f => 
    !driveSearch || f.name.toLowerCase().includes(driveSearch.toLowerCase())
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Nom du produit *
          </label>
          <input
            type="text"
            required
            placeholder="Ex: Formation E-commerce 2026"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Tunnel associé (Optionnel)
          </label>
          <select
            value={funnelId}
            onChange={e => setFunnelId(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="">Aucun tunnel assigné</option>
            {funnels.map(f => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Description
        </label>
        <textarea
          rows={2}
          placeholder="Décrivez votre produit en quelques mots..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Prix
          </label>
          <input
            type="number"
            required
            min={0}
            step={100}
            value={price}
            onChange={e => setPrice(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Devise
          </label>
          <select
            value={currency}
            onChange={e => setCurrency(e.target.value as CurrencyType)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="FCFA">FCFA (XOF/XAF)</option>
            <option value="EUR">EUR (€)</option>
            <option value="USD">USD ($)</option>
            <option value="GNF">GNF (Guinée)</option>
            <option value="CDF">CDF (Congo)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Type de facturation
          </label>
          <select
            value={paymentType}
            onChange={e => setPaymentType(e.target.value as Product['paymentType'])}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="one_time">Paiement Unique</option>
            <option value="subscription">Abonnement Mensuel</option>
            <option value="installment">Paiement en Plusieurs Fois</option>
          </select>
        </div>
      </div>

      {/* Google Drive Digital Product Section */}
      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <HardDrive className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span>Livraison Automatique Google Drive</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold">
                  Workspace
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Envoyer automatiquement ce fichier Drive sécurisé après validation du paiement
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={isDigitalDelivery}
              onChange={e => setIsDigitalDelivery(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
          </label>
        </div>

        {isDigitalDelivery && (
          <div className="pt-2 border-t border-emerald-100 space-y-3">
            {selectedDriveFile ? (
              <div className="p-3 bg-white rounded-xl border border-emerald-200 flex items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {selectedDriveFile.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Google Drive • Lien sécurisé avec permission lecture
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleOpenDrivePicker}
                    className="px-2.5 py-1 text-xs text-indigo-600 hover:bg-indigo-50 rounded-lg font-bold"
                  >
                    Changer
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDriveFile(null)}
                    className="p-1 text-slate-400 hover:text-rose-500 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={handleOpenDrivePicker}
                  className="w-full py-2.5 px-4 bg-white hover:bg-emerald-50/50 border border-dashed border-emerald-300 rounded-xl text-xs font-bold text-emerald-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <HardDrive className="w-4 h-4" />
                  <span>Sélectionner un fichier dans mon Google Drive</span>
                </button>
              </div>
            )}

            {/* Drive Picker Dialog */}
            {showDrivePicker && (
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-emerald-600" />
                    <span>Choisir dans votre Google Drive</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDrivePicker(false)}
                    className="text-xs text-slate-400 hover:text-slate-600"
                  >
                    Fermer
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Rechercher un fichier Drive (PDF, ZIP, Vidéo)..."
                    value={driveSearch}
                    onChange={e => setDriveSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>

                <div className="max-h-48 overflow-y-auto space-y-1.5">
                  {isLoadingDriveFiles ? (
                    <div className="p-4 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                      <span>Chargement des fichiers Google Drive...</span>
                    </div>
                  ) : filteredDriveFiles.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-400">
                      Aucun fichier trouvé.
                    </div>
                  ) : (
                    filteredDriveFiles.map(file => (
                      <div
                        key={file.id}
                        onClick={() => {
                          setSelectedDriveFile(file);
                          setShowDrivePicker(false);
                        }}
                        className="p-2 hover:bg-emerald-50 rounded-lg border border-transparent hover:border-emerald-200 cursor-pointer flex items-center justify-between text-xs transition-colors"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-semibold text-slate-800 truncate">{file.name}</span>
                        </div>
                        {selectedDriveFile?.id === file.id && (
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Image de présentation (URL)
        </label>
        <input
          type="url"
          value={image}
          onChange={e => setImage(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-600"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Avantages & Caractéristiques incluses
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            placeholder="Ex: 50+ templates inclus"
            value={newFeature}
            onChange={e => setNewFeature(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddFeature();
              }
            }}
            className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
          <button
            type="button"
            onClick={handleAddFeature}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
          >
            Ajouter
          </button>
        </div>

        <div className="space-y-1 max-h-28 overflow-y-auto">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-center justify-between px-2.5 py-1 bg-slate-100 rounded-md text-xs text-slate-700">
              <span>• {feat}</span>
              <button
                type="button"
                onClick={() => handleRemoveFeature(idx)}
                className="text-slate-400 hover:text-rose-500 p-0.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md shadow-indigo-600/20"
        >
          <span>{productToEdit ? 'Enregistrer les modifications' : 'Créer le produit'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

export const NewProductModal: React.FC<NewProductModalProps> = ({
  isOpen,
  onClose,
  productToEdit
}) => {
  const { isNewProductModalOpen, closeNewProductModal } = useFunnel();

  const showModal = isOpen !== undefined ? isOpen : isNewProductModalOpen;
  const handleClose = onClose || closeNewProductModal;

  return (
    <Modal
      isOpen={showModal}
      onClose={handleClose}
      title={productToEdit ? 'Modifier le produit' : 'Créer un nouveau produit'}
      subtitle="Configurez le tarif, les fichiers Google Drive et le mode de paiement"
      maxWidth="xl"
    >
      <ProductFormInner
        key={productToEdit?.id || 'new-product-form'}
        productToEdit={productToEdit}
        onClose={handleClose}
      />
    </Modal>
  );
};
