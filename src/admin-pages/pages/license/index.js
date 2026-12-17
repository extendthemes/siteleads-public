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

	// eslint-disable-next-line no-unreachable
	return null;
}

export default withErrorBoundary(LicensePage);
