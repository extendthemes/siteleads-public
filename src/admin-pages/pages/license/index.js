import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Badge } from '@siteleads/shadcn-ui/components/ui/badge';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import { Input } from '@siteleads/shadcn-ui/components/ui/input';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { useMemo, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

const {
	key = '',
	status = 'inactive',
	contact_url: contactUrl = '#',
	activate_nonce: activateNonce = '',
	activate_url: activateUrl = '',
} = window.siteLeadsUtils?.license || {};

const { upgrade_url: purchaseUrl = '#' } = window.siteLeadsUtils || {};

function LicensePage() {
	//#if PRO
	const [licenseKey, setLicenseKey] = useState(key);
	const [licenseStatus, setLicenseStatus] = useState(status);
	const [isLoading, setIsLoading] = useState(false);
	const [responseMessage, setResponseMessage] = useState({
		type: '',
		text: '',
	});

	const handleActivate = async () => {
		const action = licenseStatus === 'valid' ? 'deactivate' : 'activate';

		setIsLoading(true);

		const formData = new FormData();
		formData.append('action', 'siteleads_pro_update_license');
		formData.append('license_key', licenseKey);
		formData.append('nonce', activateNonce);
		formData.append('action_type', action);

		try {
			const response = await fetch(activateUrl, {
				method: 'POST',
				body: formData,
			});

			const data = await response.json();

			if (data.success) {
				const newStatus = action === 'activate' ? 'valid' : '';
				setLicenseStatus(newStatus);
				setResponseMessage({
					type: 'success',
					text: data.data.message,
				});
			} else {
				setResponseMessage({ type: 'error', text: data.data.message });
			}
		} catch (error) {
			setResponseMessage({
				type: 'error',
				text: __('An error occurred. Please try again.', 'siteleads'),
			});
		} finally {
			setIsLoading(false);
		}
	};

	const buttonLabel = useMemo(() => {
		if (isLoading) {
			return licenseStatus === 'valid'
				? __('Deactivating…', 'siteleads')
				: __('Activating…', 'siteleads');
		}
		return licenseStatus === 'valid'
			? __('Deactivate License', 'siteleads')
			: __('Activate License', 'siteleads');
	}, [isLoading, licenseStatus]);

	return (
		<div className="m-4 max-w-4xl">
			<Card>
				<CardHeader>
					<div className="flex items-center gap-4">
						<CardTitle className="text-2xl">
							{__('License', 'siteleads')}
						</CardTitle>
						<Badge
							variant={
								licenseStatus === 'valid'
									? 'success'
									: 'outline'
							}
						>
							{licenseStatus === 'valid'
								? __('Active', 'siteleads')
								: __('Inactive', 'siteleads')}
						</Badge>
					</div>
					<CardDescription>
						{__(
							'Thank you for purchasing SiteLeads Pro! Please enter your license key below.',
							'siteleads'
						)}
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="grid w-full max-w-md items-center gap-2">
						<Label htmlFor="license-key">
							{__('License Key', 'siteleads')}
						</Label>
						<div className="flex gap-2">
							<Input
								id="license-key"
								value={licenseKey}
								onChange={(e) => setLicenseKey(e.target.value)}
								placeholder="Enter your license key"
								disabled={
									isLoading || licenseStatus === 'valid'
								}
							/>
							<Button
								onClick={handleActivate}
								disabled={isLoading}
							>
								{buttonLabel}
							</Button>
						</div>
					</div>
					{responseMessage.text && (
						<p
							className={`mt-4 text-sm ${
								responseMessage.type === 'success'
									? 'text-green-600'
									: 'text-red-600'
							}`}
						>
							{responseMessage.text}
						</p>
					)}
				</CardContent>
				<CardFooter>
					<p className="text-sm text-muted-foreground">
						{__(
							'Any questions or problems with your license?',
							'siteleads'
						)}
						<a
							href={contactUrl}
							target="_blank"
							className="text-primary underline"
							rel="noreferrer"
						>
							{__('Contact us!', 'siteleads')}
						</a>
					</p>
				</CardFooter>
			</Card>
		</div>
	);

	//#endif

	//#if FREE
	// eslint-disable-next-line no-unreachable
	return null;
	//#endif
}

export const LicenseUpgradePage = () => {
	return (
		<div className="m-4 max-w-4xl">
			<Card>
				<CardHeader>
					<div className="flex items-center gap-4">
						<CardTitle className="text-2xl">
							{__('Upgrade to Pro', 'siteleads')}
						</CardTitle>
					</div>
					<CardDescription>
						{__(
							'Unlock advanced features and premium support by upgrading to SiteLeads Pro!',
							'siteleads'
						)}
					</CardDescription>
				</CardHeader>
				<CardContent>
					<p>
						You better subscribe, you better get now, you better
						upgrade to SiteLeads Pro, right now! Cuz Santa is coming
						to town!
					</p>
					<a href={purchaseUrl} target="_blank" rel="noreferrer">
						<Button className="mt-4">
							{__('Upgrade to Pro', 'siteleads')}
						</Button>
					</a>
				</CardContent>
			</Card>
		</div>
	);
};

export default withErrorBoundary(LicensePage);
