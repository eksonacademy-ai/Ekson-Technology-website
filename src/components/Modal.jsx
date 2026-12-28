import * as Dialog from '@radix-ui/react-dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Modal({ isOpen, onClose, children, maxWidth = 'max-w-4xl', title = 'Details' }) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-ekson-ink/78 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none">
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, y: 22, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.985 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'pointer-events-auto relative w-full max-h-[88vh] overflow-y-auto bg-white border border-ekson-border shadow-2xl p-6 md:p-10 focus:outline-none',
                    maxWidth
                  )}
                >
                  <Dialog.Title className="sr-only">{title}</Dialog.Title>
                  <Dialog.Description className="sr-only">{title} dialog</Dialog.Description>
                  <Dialog.Close
                    aria-label="Close modal"
                    className="sticky top-0 float-right z-10 inline-flex items-center justify-center w-9 h-9 border border-ekson-border bg-white text-ekson-navy hover:bg-ekson-navy hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </Dialog.Close>
                  {children}
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
