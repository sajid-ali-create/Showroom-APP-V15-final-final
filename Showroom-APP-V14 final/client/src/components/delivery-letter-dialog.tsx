import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Sale, Car, Customer, Payment } from "@shared/schema";

interface SaleWithDetails extends Sale {
  car: Car;
  customer: Customer;
  seller?: Customer | null;
}

interface DeliveryLetterDialogProps {
  sale: SaleWithDetails;
  onClose: () => void;
}

export function DeliveryLetterDialog({ sale, onClose }: DeliveryLetterDialogProps) {
  const { data: saleWithSeller } = useQuery<SaleWithDetails>({
    queryKey: [`/api/sales/${sale.id}`],
  });

  const { data: payments } = useQuery<Payment[]>({
    queryKey: [`/api/payments/sale/${sale.id}`],
  });

  const handlePrint = () => {
    window.print();
  };

  // Use the fetched sale with seller data if available, otherwise use the prop
  const saleData = saleWithSeller || sale;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Delivery Letter</span>
            <Button variant="outline" size="sm" onClick={handlePrint} data-testid="button-print">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          </DialogTitle>
        </DialogHeader>

        <style>{`
          @media print {
            @page {
              size: A4;
              margin: 0;
            }
            
            /* Hide dialog overlay */
            [data-radix-dialog-overlay] {
              display: none !important;
            }
            
            /* Reset dialog content positioning */
            [data-radix-dialog-content] {
              position: static !important;
              transform: none !important;
              top: auto !important;
              left: auto !important;
              right: auto !important;
              bottom: auto !important;
              padding: 0 !important;
              margin: 0 !important;
              max-width: 100% !important;
              box-shadow: none !important;
              border: none !important;
            }
            
            /* Hide dialog header and buttons */
            [data-radix-dialog-content] > div:first-child {
              display: none !important;
            }
            
            /* Hide everything by default */
            body * {
              visibility: hidden;
            }
            
            /* Show only the delivery letter */
            #delivery-letter,
            #delivery-letter * {
              visibility: visible;
            }
            
            /* Remove all top spacing from delivery letter */
            #delivery-letter {
              margin: 0 !important;
              padding: 0 !important;
            }
            
            body {
              margin: 0 !important;
              padding: 0 !important;
            }
            
            html {
              margin: 0 !important;
              padding: 0 !important;
            }
            
            /* Compact spacing for print */
            .space-y-6 > * + * {
              margin-top: 0.5rem !important;
            }
            .print\\:text-2xs {
              font-size: 0.65rem !important;
              line-height: 0.9rem !important;
            }
            .print\\:gap-2 {
              gap: 0.5rem !important;
            }
            .print\\:py-1 {
              padding-top: 0.25rem !important;
              padding-bottom: 0.25rem !important;
            }
            .print\\:my-1 {
              margin-top: 0.25rem !important;
              margin-bottom: 0.25rem !important;
            }
            .print\\:text-base {
              font-size: 0.875rem !important;
            }
            .print\\:text-sm {
              font-size: 0.75rem !important;
            }
            .print\\:text-xl {
              font-size: 1.75rem !important;
            }
            .print\\:mt-8 {
              margin-top: 2rem !important;
            }
          }
        `}</style>

        <div className="space-y-6 print:compact print:space-compact" id="delivery-letter">
          <div className="text-center border-b pb-2 print:py-1">
            <h2 className="text-2xl font-bold print:text-xl print:my-1">AL RAZA MOTORS</h2>
            <p className="text-xs mt-1 print:mt-0 print:text-2xs">
              Shop No: 2, Plot No. 714/5, Ashfaque Plaza, Jamshed Quarter, New M.A. Jinnah Road, Karachi
            </p>
            <h3 className="text-lg font-semibold mt-2 print:text-sm print:my-1">VEHICLE DELIVERY LETTER</h3>
          </div>

          <div className="grid grid-cols-2 gap-6 print:gap-2">
            <div>
              <h3 className="font-semibold mb-2 text-base">Customer Details</h3>
              <div className="space-y-1 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium">{saleData.customer.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Phone:</span>
                  <p className="font-medium">{saleData.customer.phone}</p>
                </div>
                {saleData.customer.email && (
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <p className="font-medium">{saleData.customer.email}</p>
                  </div>
                )}
                {saleData.customer.address && (
                  <div>
                    <span className="text-muted-foreground">Address:</span>
                    <p className="font-medium">{saleData.customer.address}</p>
                  </div>
                )}
                {saleData.customer.idProof && (
                  <div>
                    <span className="text-muted-foreground">ID Proof:</span>
                    <p className="font-medium">{saleData.customer.idProof}</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2 text-base">Vehicle Details</h3>
              <div className="space-y-1 text-sm">
                <div>
                  <span className="text-muted-foreground">Make & Model:</span>
                  <p className="font-medium">{saleData.car.make} {saleData.car.model}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Registration:</span>
                  <p className="font-medium">{saleData.car.registrationNumber}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Year:</span>
                  <p className="font-medium">{saleData.car.year}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Color:</span>
                  <p className="font-medium">{saleData.car.color}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Mileage:</span>
                  <p className="font-medium">{saleData.car.mileage.toLocaleString()} km</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Fuel Type:</span>
                  <p className="font-medium capitalize">{saleData.car.fuelType}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Transmission:</span>
                  <p className="font-medium capitalize">{saleData.car.transmission}</p>
                </div>
                {saleData.car.chassisNumber && (
                  <div>
                    <span className="text-muted-foreground">Chassis Number:</span>
                    <p className="font-medium">{saleData.car.chassisNumber}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="border-t pt-3">
            <h3 className="font-semibold mb-2 text-base">Payment Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm mb-3">
              <div>
                <span className="text-muted-foreground">Sale Price:</span>
                <p className="font-medium">Rs {parseFloat(saleData.salePrice).toLocaleString()}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Sale Date:</span>
                <p className="font-medium">{new Date(saleData.saleDate).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Total Paid:</span>
                <p className="font-medium text-green-600">Rs {parseFloat(saleData.totalPaid).toLocaleString()}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Balance Remaining:</span>
                <p className={`font-medium ${saleData.totalRemaining !== "0.00" ? "text-orange-600" : "text-green-600"}`}>
                  Rs {parseFloat(saleData.totalRemaining).toLocaleString()}
                </p>
              </div>
            </div>

            {payments && payments.length > 0 && (
              <div className="mt-3">
                <h4 className="font-semibold text-sm mb-1">Payment History</h4>
                <div className="border rounded-md overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-2 border-b">Date</th>
                        <th className="text-left p-2 border-b">Amount</th>
                        <th className="text-left p-2 border-b">Method</th>
                        <th className="text-left p-2 border-b">Reference</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((payment, index) => (
                        <tr key={payment.id} className={index % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                          <td className="p-2 border-b">{new Date(payment.paymentDate).toLocaleDateString()}</td>
                          <td className="p-2 border-b font-medium">Rs {parseFloat(payment.amount).toLocaleString()}</td>
                          <td className="p-2 border-b capitalize">{payment.paymentMethod.replace('_', ' ')}</td>
                          <td className="p-2 border-b">{payment.referenceNumber || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {saleData.notes && (
            <div className="border-t pt-3">
              <h3 className="font-semibold mb-1 text-sm">Additional Notes</h3>
              <p className="text-xs text-muted-foreground">{saleData.notes}</p>
            </div>
          )}

          <div className="border-t pt-4 mt-4">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-sm font-medium mb-1">Customer Signature</p>
                <div className="border-b-2 border-foreground/40 h-12"></div>
                <p className="text-sm font-medium pt-1">{saleData.customer.name}</p>
                <div className="pt-1">
                  <p className="text-xs text-muted-foreground">CNIC / ID Card No:</p>
                  <p className="text-xs">{saleData.customer.idProof || '_________________________'}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium mb-1">Authorized Signature</p>
                <div className="border-b-2 border-foreground/40 h-12"></div>
                <p className="text-sm font-medium pt-1">AL RAZA MOTORS</p>
                <div className="pt-1">
                  <p className="text-xs text-muted-foreground">CNIC / ID Card No:</p>
                  <p className="text-xs">{saleData.seller?.idProof || '_________________________'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-muted-foreground mt-3 print:mt-8">
            <p>This is a computer-generated delivery letter</p>
            <p>Date of Issue: {new Date().toLocaleDateString('en-GB')} {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
