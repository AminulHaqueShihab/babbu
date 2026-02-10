import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export type PaymentMethod = 'COD' | 'BKASH_MANUAL' | 'BKASH_API' | 'SSLCOMMERZ';

type PaymentSelectorProps = {
	value: PaymentMethod;
	onChange: (next: PaymentMethod) => void;
	transactionId: string;
	onTransactionChange: (next: string) => void;
	error?: string;
};

export function PaymentSelector({
	value,
	onChange,
	transactionId,
	onTransactionChange,
	error,
}: PaymentSelectorProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
			className='space-y-4'
		>
			<div className='grid gap-3'>
				<button
					type='button'
					className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
						value === 'COD'
							? 'border-primary bg-primary/10'
							: 'border-border hover:border-primary/40'
					}`}
					onClick={() => onChange('COD')}
				>
					<div>
						<div className='text-sm font-semibold'>Cash on Delivery</div>
						<div className='text-xs text-muted-foreground'>
							Pay after delivery.
						</div>
					</div>
					{/* <Badge variant="secondary">Active</Badge> */}
				</button>

				<div
					className={`flex flex-col rounded-2xl gap-3 border p-4 text-left transition ${
						value === 'BKASH_MANUAL'
							? 'border-primary bg-primary/10'
							: 'border-border hover:border-primary/40'
					}`}
          onClick={() => onChange('BKASH_MANUAL')}
				>
					<button
						type='button'
						className='flex items-center justify-between rounded-2xl text-left transition w-full'
						// onClick={() => onChange('BKASH_MANUAL')}
					>
						<div>
							<div className='text-sm font-semibold'>bKash Transfer</div>
							<div className='text-xs text-muted-foreground'>
								Send money and share transaction ID.
							</div>
						</div>

						{/* <Badge variant="secondary">Active</Badge> */}
					</button>
					{value === 'BKASH_MANUAL' ? (
						<div className='rounded-2xl border bg-background p-4 text-sm text-muted-foreground'>
							<div className='space-y-2'>
								<div>Send money to bKash number: 01XXXXXXXXX</div>
								<label className='space-y-2 text-xs font-medium text-muted-foreground'>
									Enter Transaction ID *
									<input
										value={transactionId}
                    required={value === 'BKASH_MANUAL'}
										onChange={event => onTransactionChange(event.target.value)}
										className='h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
									/>
									{error ? (
										<span className='text-xs text-red-500'>{error}</span>
									) : null}
								</label>
							</div>
						</div>
					) : null}
				</div>

				{/* Bkash API payment gateway */}
				{/* <div className="flex items-center justify-between rounded-2xl border border-dashed p-4 text-left text-muted-foreground">
          <div>
            <div className="text-sm font-semibold">bKash API</div>
            <div className="text-xs">Coming soon</div>
          </div>
          <Badge variant="outline">Disabled</Badge>
        </div> */}

				{/* SSLCommerz payment gateway */}
				{/* <div className="flex items-center justify-between rounded-2xl border border-dashed p-4 text-left text-muted-foreground">
          <div>
            <div className="text-sm font-semibold">SSLCommerz</div>
            <div className="text-xs">Coming soon</div>
          </div>
          <Badge variant="outline">Disabled</Badge>
        </div> */}
			</div>
		</motion.div>
	);
}
