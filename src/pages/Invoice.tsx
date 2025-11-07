import { ArrowLeft, Download, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useApp } from '@/context/AppContext';
import { calculateInvoice, formatCurrency } from '@/utils/calculations';
import { toast } from 'sonner';

export default function Invoice() {
  const { selectedCourses } = useApp();

  if (selectedCourses.length === 0) {
    return (
      <div className="min-h-screen bg-subtle-gradient py-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">No Courses Selected</h1>
          <p className="text-muted-foreground mb-8">Please select courses to generate an invoice.</p>
          <Link to="/calculate-fees">
            <Button>Select Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const invoice = calculateInvoice(selectedCourses);

  const handleDownload = () => {
    toast.success('Invoice download started');
  };

  const handleSend = () => {
    toast.success('Invoice sent to your email');
  };

  return (
    <div className="min-h-screen bg-subtle-gradient py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/calculate-fees">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Calculator
          </Button>
        </Link>

        <Card className="p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 text-foreground">Course Fee Quote</h1>
            <p className="text-muted-foreground">Empowering the Nation Training</p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-foreground">Selected Courses</h2>
            <div className="space-y-3">
              {invoice.items.map((item) => (
                <div key={item.courseId} className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{item.title}</div>
                  </div>
                  <div className="font-medium text-foreground">{formatCurrency(item.fee)}</div>
                </div>
              ))}
            </div>
          </div>

          <Separator className="my-6" />

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-lg">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="font-medium text-foreground">{formatCurrency(invoice.subtotal)}</span>
            </div>

            {invoice.discountPercent > 0 && (
              <div className="flex justify-between text-lg">
                <span className="text-muted-foreground">
                  Discount ({invoice.discountPercent}%):
                </span>
                <span className="font-medium text-accent">-{formatCurrency(invoice.discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between text-lg">
              <span className="text-muted-foreground">
                VAT ({invoice.vatPercent}%):
              </span>
              <span className="font-medium text-foreground">{formatCurrency(invoice.vatAmount)}</span>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex justify-between text-2xl font-bold mb-8">
            <span className="text-foreground">Total Amount:</span>
            <span className="text-accent">{formatCurrency(invoice.total)}</span>
          </div>

          {invoice.discountPercent > 0 && (
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-accent font-medium">
                🎉 You've saved {formatCurrency(invoice.discountAmount)} with our multi-course discount!
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleDownload} variant="outline" className="flex-1">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button onClick={handleSend} className="flex-1">
              <Send className="mr-2 h-4 w-4" />
              Email Quote
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t">
            <p className="text-sm text-muted-foreground text-center">
              This quote is valid for 30 days. Payment plans are available. Contact us for more information.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
