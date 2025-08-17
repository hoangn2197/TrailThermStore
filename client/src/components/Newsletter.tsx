import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gift, Compass, Star } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const subscribeNewsletter = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      setEmail("");
      toast({
        title: "Success!",
        description: "Thank you for subscribing! You will receive exclusive updates and offers.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      subscribeNewsletter.mutate(email);
    }
  };

  return (
    <section className="py-16 bg-forest text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Join the Adventure Community
        </h2>
        <p className="text-gray-200 text-lg mb-8">
          Get exclusive access to new products, adventure tips, and special discounts
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex gap-3">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-adventure-orange" 
              required 
            />
            <Button 
              type="submit" 
              variant="adventure"
              disabled={subscribeNewsletter.isPending}
              className="px-6 py-3 rounded-full font-semibold"
            >
              {subscribeNewsletter.isPending ? "Subscribing..." : "Subscribe"}
            </Button>
          </div>
        </form>
        
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mt-8 text-sm text-gray-300">
          <div className="flex items-center">
            <Gift className="h-4 w-4 mr-2" />
            <span>Exclusive Discounts</span>
          </div>
          <div className="flex items-center">
            <Compass className="h-4 w-4 mr-2" />
            <span>Adventure Tips</span>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-2" />
            <span>Early Access</span>
          </div>
        </div>
      </div>
    </section>
  );
}
