"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Ruler } from "lucide-react"

interface SizeGuideDialogProps {
    isOpen: boolean
    onClose: () => void
    category: "jeans" | "shirts" | "t-shirts" | "shoes"
}

export function SizeGuideDialog({ isOpen, onClose, category }: SizeGuideDialogProps) {
    const isPants = category === "jeans"
    const isShirts = category === "shirts" || category === "t-shirts"
    const isShoes = category === "shoes"

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Ruler className="h-5 w-5" />
                        Size Guide
                    </DialogTitle>
                    <DialogDescription>
                        Find your perfect fit with our comprehensive sizing charts
                    </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="chart" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="chart">Size Chart</TabsTrigger>
                        <TabsTrigger value="measure">How to Measure</TabsTrigger>
                    </TabsList>

                    <TabsContent value="chart" className="space-y-4 mt-4">
                        {isPants && (
                            <div>
                                <h3 className="font-semibold mb-3">Pants & Jeans Size Chart</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-muted">
                                                <th className="border p-2 text-left">Size</th>
                                                <th className="border p-2 text-left">Waist (inches)</th>
                                                <th className="border p-2 text-left">Hip (inches)</th>
                                                <th className="border p-2 text-left">Inseam (inches)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td className="border p-2 font-medium">28</td>
                                                <td className="border p-2">28-29</td>
                                                <td className="border p-2">34-35</td>
                                                <td className="border p-2">30-32</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">30</td>
                                                <td className="border p-2">30-31</td>
                                                <td className="border p-2">36-37</td>
                                                <td className="border p-2">30-32</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">32</td>
                                                <td className="border p-2">32-33</td>
                                                <td className="border p-2">38-39</td>
                                                <td className="border p-2">30-32</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">34</td>
                                                <td className="border p-2">34-35</td>
                                                <td className="border p-2">40-41</td>
                                                <td className="border p-2">30-32</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">36</td>
                                                <td className="border p-2">36-37</td>
                                                <td className="border p-2">42-43</td>
                                                <td className="border p-2">30-32</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">38</td>
                                                <td className="border p-2">38-39</td>
                                                <td className="border p-2">44-45</td>
                                                <td className="border p-2">30-32</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {isShirts && (
                            <div>
                                <h3 className="font-semibold mb-3">Shirts & Tops Size Chart</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-muted">
                                                <th className="border p-2 text-left">Size</th>
                                                <th className="border p-2 text-left">Chest (inches)</th>
                                                <th className="border p-2 text-left">Waist (inches)</th>
                                                <th className="border p-2 text-left">Shoulder (inches)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td className="border p-2 font-medium">S</td>
                                                <td className="border p-2">34-36</td>
                                                <td className="border p-2">28-30</td>
                                                <td className="border p-2">16-17</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">M</td>
                                                <td className="border p-2">38-40</td>
                                                <td className="border p-2">32-34</td>
                                                <td className="border p-2">17-18</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">L</td>
                                                <td className="border p-2">42-44</td>
                                                <td className="border p-2">36-38</td>
                                                <td className="border p-2">18-19</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">XL</td>
                                                <td className="border p-2">46-48</td>
                                                <td className="border p-2">40-42</td>
                                                <td className="border p-2">19-20</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">XXL</td>
                                                <td className="border p-2">50-52</td>
                                                <td className="border p-2">44-46</td>
                                                <td className="border p-2">20-21</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {isShoes && (
                            <div>
                                <h3 className="font-semibold mb-3">Shoes Size Chart</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-muted">
                                                <th className="border p-2 text-left">US Size</th>
                                                <th className="border p-2 text-left">UK Size</th>
                                                <th className="border p-2 text-left">EU Size</th>
                                                <th className="border p-2 text-left">Foot Length (inches)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td className="border p-2 font-medium">7</td>
                                                <td className="border p-2">6</td>
                                                <td className="border p-2">40</td>
                                                <td className="border p-2">9.5</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">8</td>
                                                <td className="border p-2">7</td>
                                                <td className="border p-2">41</td>
                                                <td className="border p-2">9.75</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">9</td>
                                                <td className="border p-2">8</td>
                                                <td className="border p-2">42</td>
                                                <td className="border p-2">10</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">10</td>
                                                <td className="border p-2">9</td>
                                                <td className="border p-2">43</td>
                                                <td className="border p-2">10.25</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">11</td>
                                                <td className="border p-2">10</td>
                                                <td className="border p-2">44</td>
                                                <td className="border p-2">10.5</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">12</td>
                                                <td className="border p-2">11</td>
                                                <td className="border p-2">45</td>
                                                <td className="border p-2">10.75</td>
                                            </tr>
                                            <tr>
                                                <td className="border p-2 font-medium">13</td>
                                                <td className="border p-2">12</td>
                                                <td className="border p-2">46</td>
                                                <td className="border p-2">11</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        <div className="mt-4 p-4 bg-muted rounded-lg text-sm">
                            <p className="font-medium mb-2">💡 Sizing Tips:</p>
                            <ul className="space-y-1 text-muted-foreground">
                                <li>• Measurements may vary by ±0.5 inches</li>
                                <li>• If between sizes, we recommend sizing up</li>
                                <li>• Measure yourself wearing similar undergarments</li>
                                <li>• For the most accurate fit, measure an item you own that fits well</li>
                            </ul>
                        </div>
                    </TabsContent>

                    <TabsContent value="measure" className="space-y-4 mt-4">
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold mb-3">How to Measure Yourself</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    For the best results, have someone help you measure. Use a soft measuring tape and keep it snug but not tight.
                                </p>
                            </div>

                            {(isPants || isShirts) && (
                                <div className="space-y-4">
                                    {isShirts && (
                                        <>
                                            <div className="border-l-4 border-primary pl-4">
                                                <h4 className="font-medium mb-1">Chest</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Measure around the fullest part of your chest, keeping the tape parallel to the floor.
                                                </p>
                                            </div>
                                            <div className="border-l-4 border-primary pl-4">
                                                <h4 className="font-medium mb-1">Shoulder</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Measure from the edge of one shoulder to the edge of the other, across the back.
                                                </p>
                                            </div>
                                        </>
                                    )}
                                    {isPants && (
                                        <>
                                            <div className="border-l-4 border-primary pl-4">
                                                <h4 className="font-medium mb-1">Waist</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Measure around your natural waistline, keeping one finger between the tape and your body.
                                                </p>
                                            </div>
                                            <div className="border-l-4 border-primary pl-4">
                                                <h4 className="font-medium mb-1">Hip</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Stand with feet together and measure around the fullest part of your hips.
                                                </p>
                                            </div>
                                            <div className="border-l-4 border-primary pl-4">
                                                <h4 className="font-medium mb-1">Inseam</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Measure from the top of your inner thigh down to your ankle bone.
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            {isShoes && (
                                <div className="space-y-4">
                                    <div className="border-l-4 border-primary pl-4">
                                        <h4 className="font-medium mb-1">Foot Length</h4>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Stand on a piece of paper and mark the longest point of your foot. Measure from heel to toe.
                                        </p>
                                    </div>
                                    <div className="border-l-4 border-primary pl-4">
                                        <h4 className="font-medium mb-1">Best Time to Measure</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Measure your feet at the end of the day when they're at their largest. Feet can swell throughout the day.
                                        </p>
                                    </div>
                                    <div className="border-l-4 border-primary pl-4">
                                        <h4 className="font-medium mb-1">Width Consideration</h4>
                                        <p className="text-sm text-muted-foreground">
                                            If you have wide feet, consider going up half a size for better comfort.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}
