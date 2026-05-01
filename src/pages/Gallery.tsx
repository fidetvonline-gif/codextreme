import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ImageIcon, Filter, Loader2, Maximize2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GalleryItem } from '@/types';
import { api } from '@/lib/api';

export default function Gallery() {
  const [galleryList, setGalleryList] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      setIsLoading(true);
      try {
        const data = await api.getPublicData();
        
        if (data.gallery) {
          setGalleryList(data.gallery);
        }
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const categories = ['All', 'Academy', 'Students', 'Events', 'Projects'];

  return (
    <div className="flex flex-col gap-20 pb-20 pt-20">
      {/* Header */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="w-fit mx-auto px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary text-primary">
            Visual Journey
          </Badge>
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl uppercase leading-none">
            Our <span className="text-primary italic">Gallery</span>
          </h1>
          <p className="text-lg text-muted-foreground font-medium leading-relaxed">
            Explore moments of learning, innovation, and community at CodeXtreme ICT Academy.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex justify-center py-40">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <Tabs defaultValue="All" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-muted p-1 rounded-full h-14 border border-primary/10">
                {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="rounded-full px-8 font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-12"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {categories.map((cat) => (
              <TabsContent key={cat} value={cat} className="focus-visible:ring-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {galleryList
                    .filter(item => cat === 'All' || item.category === cat)
                    .length === 0 ? (
                      <div className="col-span-full py-40 text-center flex flex-col items-center gap-6 bg-muted/20 rounded-[3rem] border-2 border-dashed border-muted">
                        <ImageIcon size={64} className="text-muted-foreground opacity-20" />
                        <div className="flex flex-col gap-2">
                          <p className="text-xl font-bold uppercase tracking-tighter">No images found</p>
                          <p className="text-muted-foreground font-medium">We haven't uploaded images to this category yet.</p>
                        </div>
                      </div>
                    ) : (
                      galleryList
                        .filter(item => cat === 'All' || item.category === cat)
                        .map((item, index) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="group relative aspect-square overflow-hidden rounded-[2.5rem] bg-muted cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
                            onClick={() => setSelectedImage(item)}
                          >
                            <img
                              src={item.image_url}
                              alt={item.title}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0">
                              <Badge className="w-fit mb-3 bg-primary text-white border-none font-bold uppercase tracking-widest text-[8px]">
                                {item.category}
                              </Badge>
                              <h3 className="text-white font-black uppercase tracking-tighter text-xl leading-tight">
                                {item.title}
                              </h3>
                              <Button size="icon" variant="secondary" className="absolute top-8 right-8 h-10 w-10 rounded-xl scale-0 group-hover:scale-100 transition-transform delay-100">
                                <Maximize2 size={18} />
                              </Button>
                            </div>
                          </motion.div>
                        ))
                    )
                  }
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4 md:p-10"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-w-6xl w-full aspect-video md:aspect-auto md:max-h-[85vh] overflow-hidden rounded-[3rem] shadow-2xl border"
            onClick={e => e.stopPropagation()}
          >
            <img 
              src={selectedImage.image_url} 
              alt={selectedImage.title}
              className="w-full h-full object-contain bg-black"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-black/80 to-transparent text-white">
              <Badge className="mb-4 bg-primary text-white border-none font-bold uppercase tracking-widest px-4 py-1">
                {selectedImage.category}
              </Badge>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                {selectedImage.title}
              </h2>
            </div>
            <Button 
              size="icon" 
              variant="outline" 
              className="absolute top-8 right-8 h-12 w-12 rounded-full border-white/20 hover:bg-white/10 text-white"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
