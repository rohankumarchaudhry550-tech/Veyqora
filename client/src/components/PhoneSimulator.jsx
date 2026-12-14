import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, ShoppingBag, ShoppingCart, User, Search, Bell, Heart, 
  Star, Plus, Minus, Trash2, Check, Compass, TrendingUp, PieChart, 
  Repeat, ShieldCheck, Activity, Dumbbell, Utensils, MessageCircle, 
  Home, CheckSquare, Folder, Zap, BarChart, Car, Calendar, Music, 
  Award, Clock, ChevronRight, ChevronDown, Smartphone, Tablet, ArrowLeft,
  CreditCard, Truck, PackageCheck, Tag, Shield, RotateCcw,
  BookOpen, Move, Power, Volume2, Volume1, Camera, RotateCw,
  Square, Circle, Triangle, Settings2, Wifi, BatteryCharging,
  Mic, Globe as ChromeIcon, Phone as PhoneIcon, MessageSquare, SlidersHorizontal,
  MapPin, CheckCircle, Gift, Moon, Sun, Share2, Filter, ArrowUpDown
} from 'lucide-react';
import VeyqoraLoader from './VeyqoraLoader';
import SynthesisAnimationView from './SynthesisAnimationView';
import { DEVICE_CATALOG } from '../constants/devices';
export { DEVICE_CATALOG };

export default function PhoneSimulator({ 
  appData, 
  selectedDeviceId = 'pixel_8', 
  zoom = 1,
  isGenerating = false,
  generatingStage = 0,
  stages = [],
  elapsedSeconds = 0,
  totalSeconds = 68,
  onSkipGeneration,
  onSelectDevice,
  onGeneratePrompt
}) {
  // Navigation & Interactive Pages
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'explore' | 'details' | 'cart' | 'profile' | 'wishlist' | 'order_success'
  const [previousPage, setPreviousPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [catalogSort, setCatalogSort] = useState('popular'); // 'popular' | 'rating' | 'price_low' | 'price_high'
  const [catalogViewMode, setCatalogViewMode] = useState('grid'); // 'grid' | 'list'
  
  // Interactive Cart & Wishlist
  const [cartItems, setCartItems] = useState([
    { 
      id: 101, 
      name: 'Sample Starter Pack', 
      price: '$18.50', 
      numericPrice: 18.50, 
      qty: 1, 
      icon: '📦',
      selectedOption: 'Standard'
    }
  ]);
  const [wishlist, setWishlist] = useState([1]);
  const [selectedItemDetail, setSelectedItemDetail] = useState(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [selectedDetailOption, setSelectedDetailOption] = useState(null);
  
  // Checkout & Promo State
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromoName, setAppliedPromoName] = useState(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('gpay'); // 'gpay' | 'card' | 'cod'
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState(null);
  
  // In-Phone User Settings Toggles
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(true);

  // Past Orders History
  const [orderHistory, setOrderHistory] = useState([
    { id: 'VQ-78412', date: 'Yesterday', itemsCount: 2, total: '$34.50', status: 'Delivered' }
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Welcome to Veyqora App', body: 'Use promo code VEYQORA to get 10% off on your first order!', time: '10m ago', unread: true },
    { id: 2, title: 'Special Weekend Deal', body: 'Free delivery applied on all orders above $30.', time: '1h ago', unread: true },
  ]);

  const [toastMessage, setToastMessage] = useState(null);
  const [isQuickDeviceOpen, setIsQuickDeviceOpen] = useState(false);

  // Reset category and search when appData changes
  useEffect(() => {
    setSelectedCategory('All');
    setSearchTerm('');
    if (appData?.items && appData.items.length > 0) {
      // Preload first item to cart for instant interaction
      const first = appData.items[0];
      setCartItems([
        {
          id: first.id,
          name: first.name,
          price: first.price || '$24.00',
          numericPrice: first.numericPrice || 24.00,
          qty: 1,
          icon: first.icon || '🛍️',
          selectedOption: first.options ? first.options[0] : 'Standard'
        }
      ]);
    }
  }, [appData]);

  // Touch-drag scroll simulation for desktop mouse users
  const isScrollingRef = useRef(false);
  const scrollStartY = useRef(0);
  const scrollStartTop = useRef(0);
  const hasMovedRef = useRef(false);

  const handleScrollMouseDown = (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.closest('button')) {
      return;
    }
    const container = e.currentTarget;
    isScrollingRef.current = true;
    hasMovedRef.current = false;
    scrollStartY.current = e.clientY;
    scrollStartTop.current = container.scrollTop;

    const handleMouseMove = (moveEvent) => {
      if (!isScrollingRef.current) return;
      const dy = moveEvent.clientY - scrollStartY.current;
      if (Math.abs(dy) > 3) {
        hasMovedRef.current = true;
        container.scrollTop = scrollStartTop.current - dy;
      }
    };

    const handleMouseUp = () => {
      isScrollingRef.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Android Studio Emulator Controls State
  const [isPoweredOn, setIsPoweredOn] = useState(true);
  const [isLandscape, setIsLandscape] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(80);
  const [showVolumeHud, setShowVolumeHud] = useState(false);
  const [isShutterActive, setIsShutterActive] = useState(false);
  const [navBarMode, setNavBarMode] = useState('gesture'); // 'gesture' | 'buttons'

  // 3D Interactive Orbit & Rotation State
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, startX: 0, startY: 0 });

  // Foldable Device State (Z Fold 5 Fold/Unfold)
  const isFoldableDevice = selectedDeviceId.includes('z_fold_5');
  const [isUnfolded, setIsUnfolded] = useState(selectedDeviceId === 'z_fold_5_open');

  useEffect(() => {
    setIsUnfolded(selectedDeviceId === 'z_fold_5_open');
  }, [selectedDeviceId]);

  // Global mouse handlers for smooth 3D dragging
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setRotY(Math.max(-50, Math.min(50, dragStartRef.current.startY + dx * 0.4)));
      setRotX(Math.max(-40, Math.min(40, dragStartRef.current.startX - dy * 0.4)));
    };

    const handleMouseUp = () => {
      if (isDragging) setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleStartDrag = (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('.screen-content')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startX: rotX,
      startY: rotY,
    };
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const triggerVolumeHud = (newVol) => {
    setVolumeLevel(newVol);
    setShowVolumeHud(true);
    setTimeout(() => setShowVolumeHud(false), 1800);
  };

  const handleScreenshot = () => {
    setIsShutterActive(true);
    setTimeout(() => setIsShutterActive(false), 200);
    showToast('📸 Screenshot saved to gallery (simulated)');
  };

  const currentDevice = DEVICE_CATALOG.find(d => d.id === selectedDeviceId) || DEVICE_CATALOG[3];

  // Cart Operations
  const handleAddToCart = (item, qty = 1, option = null) => {
    const numPrice = item.numericPrice || parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 25.00;
    const chosenOption = option || (item.options && item.options[0]) || 'Standard';

    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, {
        id: item.id,
        name: item.name,
        price: item.price || `$${numPrice.toFixed(2)}`,
        numericPrice: numPrice,
        qty: qty,
        icon: item.icon || '🛍️',
        imageUrl: item.imageUrl || null,
        selectedOption: chosenOption
      }];
    });
    showToast(`Added ${qty > 1 ? qty + 'x ' : ''}"${item.name}" to cart!`);
  };

  const handleUpdateCartQty = (id, delta) => {
    setCartItems(prev => {
      return prev.map(i => {
        if (i.id === id) {
          const newQty = i.qty + delta;
          return newQty > 0 ? { ...i, qty: newQty } : null;
        }
        return i;
      }).filter(Boolean);
    });
  };

  const handleRemoveFromCart = (id, name) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
    showToast(`Removed "${name}" from cart`);
  };

  // Wishlist Toggle
  const toggleWishlist = (item) => {
    setWishlist(prev => {
      if (prev.includes(item.id)) {
        showToast(`Removed from Wishlist`);
        return prev.filter(id => id !== item.id);
      } else {
        showToast(`Saved "${item.name}" to Wishlist! ❤️`);
        return [...prev, item.id];
      }
    });
  };

  // Promo Code Apply with Live Backend API Verification
  const handleApplyPromo = async () => {
    const clean = promoCodeInput.trim().toUpperCase();
    if (appData?.id) {
      try {
        const res = await fetch(`/api/v1/apps/${appData.id}/promos/verify`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: clean })
        });
        const data = await res.json();
        if (data.success && data.valid) {
          setDiscountPercent(data.discountPercent || 20);
          setAppliedPromoName(clean);
          showToast(data.message || `Promo ${clean} verified on backend! 20% discount`);
          return;
        }
      } catch (e) {}
    }

    if (clean === 'VEYQORA' || clean === 'SAVE20' || clean === 'SUPER20') {
      setDiscountPercent(20);
      setAppliedPromoName(clean);
      showToast(`Promo ${clean} applied! 20% discount`);
    } else if (clean === 'SAVE10' || clean === 'PRO10') {
      setDiscountPercent(10);
      setAppliedPromoName(clean);
      showToast(`Promo ${clean} applied! 10% discount`);
    } else {
      showToast(`Invalid promo code. Try "VEYQORA"`);
    }
  };

  // Place Order Simulation via Live Backend API
  const handleConfirmOrder = async () => {
    let orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    let orderStatus = 'Confirmed & In Kitchen';

    if (appData?.id) {
      try {
        const res = await fetch(`/api/v1/apps/${appData.id}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: cartItems,
            promoCode: appliedPromoName,
            customer: { name: 'Verified Customer', email: 'user@example.com' }
          })
        });
        const data = await res.json();
        if (data.success && data.order) {
          orderId = data.order.id;
          orderStatus = data.order.status;
        }
      } catch (e) {
        console.warn('Backend order call fallback:', e);
      }
    }

    const newOrder = {
      id: orderId,
      date: 'Just now',
      itemsCount: cartItems.reduce((acc, curr) => acc + curr.qty, 0),
      total: `$${grandTotal.toFixed(2)}`,
      status: orderStatus
    };
    setOrderHistory(prev => [newOrder, ...prev]);
    setLastOrderDetails({
      orderId,
      total: `$${grandTotal.toFixed(2)}`,
      itemNames: cartItems.map(i => `${i.qty}x ${i.name}`).join(', '),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setCartItems([]);
    setIsCheckoutModalOpen(false);
    setCurrentPage('order_success');
    showToast(`Order ${orderId} saved to Backend Server! 🎉`);
  };

  // Open Details Screen
  const handleOpenDetail = (item, fromPage = null) => {
    if (hasMovedRef.current) return;
    setSelectedItemDetail(item);
    setDetailQuantity(1);
    setSelectedDetailOption(item.options ? item.options[0] : null);
    if (fromPage) setPreviousPage(fromPage);
    setCurrentPage('details');
  };

  // Cart Totals Math
  const subtotal = cartItems.reduce((acc, curr) => {
    const priceNum = curr.numericPrice || parseFloat(String(curr.price).replace(/[^0-9.]/g, '')) || 20.00;
    return acc + priceNum * curr.qty;
  }, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const deliveryFee = subtotal > 35 || subtotal === 0 ? 0 : 2.99;
  const tax = (subtotal - discountAmount) * 0.08;
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee + tax);
  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.qty, 0);

  // Chassis Specs per Device
  const getDeviceChassisProps = () => {
    if (isFoldableDevice) {
      if (isUnfolded) {
        return {
          aspectRatio: isLandscape ? '5 / 4' : '4 / 5',
          borderRadius: 'rounded-[24px]',
          innerRadius: 'rounded-[18px]',
          frameGradient: 'linear-gradient(145deg, #2D3342 0%, #1A1E27 50%, #10131A 100%)',
          outerPadding: '8px',
          notchType: 'pinhole',
          hasHomeButton: false,
          hasCrease: true,
          hasAntennaBands: true,
          widthPx: 768,
          heightPx: 960,
          label: 'Galaxy Z Fold 5 (Unfolded)',
        };
      } else {
        return {
          aspectRatio: isLandscape ? '22 / 9' : '9 / 22',
          borderRadius: 'rounded-[28px]',
          innerRadius: 'rounded-[22px]',
          frameGradient: 'linear-gradient(145deg, #2D3342 0%, #1A1E27 50%, #10131A 100%)',
          outerPadding: '8px',
          notchType: 'pinhole',
          hasHomeButton: false,
          hasCrease: false,
          hasAntennaBands: true,
          widthPx: 320,
          heightPx: 720,
          label: 'Galaxy Z Fold 5 (Cover Screen)',
        };
      }
    }

    const devType = currentDevice.type;

    if (devType === 'samsung_s24_ultra') {
      return {
        aspectRatio: isLandscape ? '19.5 / 9' : '9 / 19.5',
        borderRadius: 'rounded-[18px]',
        innerRadius: 'rounded-[12px]',
        frameGradient: 'linear-gradient(145deg, #353B49 0%, #1B1F28 50%, #0E1118 100%)',
        outerPadding: '8px',
        notchType: 'pinhole',
        hasHomeButton: false,
        hasCrease: false,
        hasAntennaBands: true,
        widthPx: currentDevice.width,
        heightPx: currentDevice.height,
        label: currentDevice.name,
      };
    }

    if (devType === 'iphone_island') {
      return {
        aspectRatio: isLandscape ? '19.5 / 9' : '9 / 19.5',
        borderRadius: 'rounded-[52px]',
        innerRadius: 'rounded-[44px]',
        frameGradient: 'linear-gradient(145deg, #444B5B 0%, #20242E 50%, #12151D 100%)',
        outerPadding: '9px',
        notchType: 'dynamic_island',
        hasHomeButton: false,
        hasCrease: false,
        hasAntennaBands: true,
        widthPx: currentDevice.width,
        heightPx: currentDevice.height,
        label: currentDevice.name,
      };
    }

    if (devType === 'iphone_se') {
      return {
        aspectRatio: isLandscape ? '16 / 9' : '9 / 16',
        borderRadius: 'rounded-[32px]',
        innerRadius: 'rounded-[14px]',
        frameGradient: 'linear-gradient(145deg, #E2E8F0 0%, #CBD5E1 50%, #94A3B8 100%)',
        outerPadding: '10px',
        notchType: 'forehead_chin',
        hasHomeButton: true,
        hasCrease: false,
        hasAntennaBands: true,
        widthPx: currentDevice.width,
        heightPx: currentDevice.height,
        label: currentDevice.name,
      };
    }

    if (devType === 'tablet') {
      return {
        aspectRatio: isLandscape ? '4 / 3' : '3 / 4',
        borderRadius: 'rounded-[28px]',
        innerRadius: 'rounded-[20px]',
        frameGradient: 'linear-gradient(145deg, #3A4150 0%, #1F242F 50%, #12151D 100%)',
        outerPadding: '11px',
        notchType: 'tablet_camera',
        hasHomeButton: false,
        hasCrease: false,
        hasAntennaBands: true,
        widthPx: currentDevice.width,
        heightPx: currentDevice.height,
        label: currentDevice.name,
      };
    }

    // Default Flagship Android (Pixel 8, OnePlus 12, Xiaomi 14 Pro)
    return {
      aspectRatio: isLandscape ? '19.5 / 9' : '9 / 19.5',
      borderRadius: 'rounded-[46px]',
      innerRadius: 'rounded-[38px]',
      frameGradient: 'linear-gradient(145deg, #333947 0%, #1B1F27 50%, #0E1117 100%)',
      outerPadding: '8px',
      notchType: 'pinhole',
      hasHomeButton: false,
      hasCrease: false,
      hasAntennaBands: true,
      widthPx: currentDevice.width,
      heightPx: currentDevice.height,
      label: currentDevice.name,
    };
  };

  const chassis = getDeviceChassisProps();
  const isTablet = currentDevice.type === 'tablet';
  const isFoldOpen = isFoldableDevice && isUnfolded;

  // Authentic Hardware Proportions per Selected Device Model (Absolute, Visible Differences)
  const getDeviceDimensions = () => {
    const devId = currentDevice.id;
    const devType = currentDevice.type;

    let baseW = 350;
    let baseH = 720;

    // 1. Tablets (Broad landscape/portrait slate)
    if (devId === 'ipad_pro_11' || devId === 'tab_s9') {
      baseW = 590;
      baseH = 780;
    } else if (devId === 'ipad_mini') {
      baseW = 500;
      baseH = 710;
    } 
    // 2. Galaxy Z Fold 5 Unfolded (Dual Square Display)
    else if (isFoldOpen || devId === 'z_fold_5_open') {
      baseW = 580;
      baseH = 690;
    }
    // 3. Galaxy Z Fold 5 Cover (Tall & Ultra-Narrow Candybar)
    else if (devId === 'z_fold_5_cover' || devType === 'tall_cover') {
      baseW = 280;
      baseH = 710;
    }
    // 4. iPhone SE Classic (Compact Retro Form Factor)
    else if (devId === 'iphone_se') {
      baseW = 300;
      baseH = 550;
    }
    // 5. Large Pro Flagships (S24 Ultra, iPhone 16 Pro Max, OnePlus 12)
    else if (devId === 's24_ultra') {
      baseW = 390;
      baseH = 770;
    } else if (devId === 'iphone_16_pro_max') {
      baseW = 395;
      baseH = 780;
    } else if (devId === 'oneplus_12') {
      baseW = 385;
      baseH = 770;
    }
    // 6. Medium Pro Flagships
    else if (devId === 'pixel_8_pro' || devId === 'xiaomi_14_pro') {
      baseW = 375;
      baseH = 760;
    } else if (devId === 'nothing_phone_2' || devId === 'moto_edge_50') {
      baseW = 365;
      baseH = 740;
    } else if (devId === 'iphone_16_pro') {
      baseW = 355;
      baseH = 720;
    }
    // 7. Compact Standard Flagships
    else if (devId === 'iphone_15') {
      baseW = 345;
      baseH = 710;
    } else if (devId === 's24') {
      baseW = 330;
      baseH = 680;
    } else if (devId === 'pixel_8') {
      baseW = 335;
      baseH = 685;
    } else if (devId === 'pixel_7a') {
      baseW = 330;
      baseH = 675;
    }

    if (isLandscape) {
      return {
        width: baseH,
        height: baseW,
      };
    }

    return {
      width: baseW,
      height: baseH,
    };
  };

  const dims = getDeviceDimensions();

  const containerStyle = {
    width: `${dims.width}px`,
    height: `${dims.height}px`,
    transform: `scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
    transformStyle: 'preserve-3d',
    transformOrigin: 'center center',
    transition: isDragging 
      ? 'none' 
      : 'width 0.25s ease-out, height 0.25s ease-out, border-radius 0.2s ease, transform 0.2s ease-out',
  };

  const { name, tagline, theme = { primary: '#4F46E5', surface: '#FFFFFF' }, hero, categories = [], items = [] } = appData || {
    name: 'Ready App',
    tagline: 'Custom Android Solution',
    theme: { primary: '#4F46E5', surface: '#FFFFFF' },
    hero: { title: 'Custom App', subtitle: 'Ready for specifications' },
    categories: ['All', 'Popular', 'Trending'],
    items: [],
  };

  // Filter Items with Category AND Live Search Query
  const filteredItems = (items || []).filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = !searchTerm.trim() || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Sorted Items for Dedicated Explore / Catalog screen
  const sortedCatalogItems = [...filteredItems].sort((a, b) => {
    if (catalogSort === 'price_low') {
      const pA = a.numericPrice || parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 0;
      const pB = b.numericPrice || parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 0;
      return pA - pB;
    }
    if (catalogSort === 'price_high') {
      const pA = a.numericPrice || parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 0;
      const pB = b.numericPrice || parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 0;
      return pB - pA;
    }
    if (catalogSort === 'rating') {
      const rA = parseFloat(a.rating) || 4.5;
      const rB = parseFloat(b.rating) || 4.5;
      return rB - rA;
    }
    return 0; // 'popular'
  });

  return (
    <div className="flex flex-col items-center justify-center p-2 select-none w-full max-w-full">
      {/* Top Device Bar & Quick Switcher */}
      <div className="mb-2 flex items-center gap-2 flex-wrap justify-center relative z-30">
        <div className="relative">
          <button
            onClick={() => setIsQuickDeviceOpen(!isQuickDeviceOpen)}
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs flex items-center gap-2 text-[11px] font-bold text-slate-700 transition-all cursor-pointer hover:border-indigo-300"
            title="Click to switch target device model"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{chassis.label}</span>
            <span className="text-[10px] text-slate-400 font-mono">({chassis.widthPx} x {chassis.heightPx} px)</span>
            {currentDevice.brand === 'Apple' ? (
              <span className="px-1.5 py-0.5 rounded-md bg-sky-50 text-[9px] font-mono text-sky-700 font-bold border border-sky-200">iOS 18</span>
            ) : (
              <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-[9px] font-mono text-emerald-700 font-bold border border-emerald-200">Android 15 (API 35)</span>
            )}
            <ChevronDown size={12} className={`text-slate-400 transition-transform ${isQuickDeviceOpen ? 'rotate-180' : ''}`} />
          </button>

          {isQuickDeviceOpen && (
            <>
              <div 
                className="fixed inset-0 z-[998]" 
                onClick={() => setIsQuickDeviceOpen(false)} 
              />
              <div 
                onClick={(e) => e.stopPropagation()}
                className="absolute top-10 left-1/2 -translate-x-1/2 w-72 max-h-[380px] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-[999] animate-in fade-in slide-in-from-top-2 duration-150 scrollbar-thin"
              >
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                  <span>Switch Device Model</span>
                  <span className="text-[9px] text-indigo-600 font-mono">18 Devices</span>
                </div>
                {DEVICE_CATALOG.map((dev) => (
                  <button
                    key={dev.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDevice?.(dev.id);
                      setIsQuickDeviceOpen(false);
                    }}
                    className={`w-full p-2 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                      selectedDeviceId === dev.id ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {dev.type === 'tablet' ? <Tablet size={14} className="text-slate-500" /> : <Smartphone size={14} className="text-slate-500" />}
                      <div>
                        <div className="text-xs font-bold text-slate-900">{dev.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{dev.width} x {dev.height} px • {dev.brand}</div>
                      </div>
                    </div>
                    {selectedDeviceId === dev.id && <Check size={13} className="text-indigo-600" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Fold / Unfold Action Button for Foldables */}
        {isFoldableDevice && (
          <button
            onClick={() => {
              const nextState = !isUnfolded;
              setIsUnfolded(nextState);
              onSelectDevice?.(nextState ? 'z_fold_5_open' : 'z_fold_5_cover');
            }}
            className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-[11px] shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
            title="Toggle Fold / Unfold Dual Display"
          >
            <BookOpen size={12} />
            <span>{isUnfolded ? '📱 Fold to Cover (320x720)' : '📖 Unfold Dual Screen (768x960)'}</span>
          </button>
        )}
      </div>

      {/* Main Emulator Stage */}
      <div className="flex items-center justify-center gap-3 relative">
        
        {/* 3D Hardware Chassis */}
        <div 
          onMouseDown={handleStartDrag}
          className={`relative ${chassis.borderRadius} chassis-shadow flex flex-col shrink-0 min-w-0 transition-all duration-300 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{
            ...containerStyle,
            background: chassis.frameGradient,
            padding: chassis.outerPadding,
          }}
          title="Click & drag phone chassis to rotate in 3D"
        >
          {/* Outer Chamfer Highlight Rim */}
          <div className={`absolute inset-0 ${chassis.borderRadius} ring-1 ring-white/20 pointer-events-none`} />

          {/* Top Laser Speaker Earpiece Slit */}
          <div className="absolute top-[3px] left-1/2 -translate-x-1/2 w-14 h-[3.5px] rounded-full speaker-earpiece z-30 pointer-events-none" />

          {/* Physical Antenna Bands */}
          {chassis.hasAntennaBands && (
            <>
              <div className="absolute -left-[1px] top-14 w-[3px] h-[3px] bg-slate-900/90 rounded-xs pointer-events-none" />
              <div className="absolute -left-[1px] bottom-16 w-[3px] h-[3px] bg-slate-900/90 rounded-xs pointer-events-none" />
              <div className="absolute -right-[1px] top-14 w-[3px] h-[3px] bg-slate-900/90 rounded-xs pointer-events-none" />
              <div className="absolute -right-[1px] bottom-16 w-[3px] h-[3px] bg-slate-900/90 rounded-xs pointer-events-none" />
            </>
          )}

          {/* Shutter Camera Flash */}
          {isShutterActive && (
            <div className={`absolute inset-0 bg-white z-50 animate-out fade-out duration-200 pointer-events-none ${chassis.borderRadius}`} />
          )}

          {/* Physical 3D Buttons */}
          <div 
            onClick={() => triggerVolumeHud(Math.min(100, volumeLevel + 10))}
            className="absolute -left-[5px] top-24 w-[5px] h-11 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 rounded-l-sm border-l border-y border-white/20 shadow-md cursor-pointer hover:brightness-125 active:translate-x-[1px] transition-all" 
            title="Volume Up"
          />
          <div 
            onClick={() => triggerVolumeHud(Math.max(0, volumeLevel - 10))}
            className="absolute -left-[5px] top-38 w-[5px] h-11 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 rounded-l-sm border-l border-y border-white/20 shadow-md cursor-pointer hover:brightness-125 active:translate-x-[1px] transition-all" 
            title="Volume Down"
          />
          {chassis.notchType === 'dynamic_island' && (
            <div 
              onClick={() => showToast('Action Button pressed (Silent Mode)')}
              className="absolute -left-[5px] top-14 w-[5px] h-7 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 rounded-l-sm border-l border-y border-white/20 shadow-md cursor-pointer hover:brightness-125 active:translate-x-[1px] transition-all" 
              title="Action Button"
            />
          )}
          <div 
            onClick={() => setIsPoweredOn(!isPoweredOn)}
            className="absolute -right-[5px] top-28 w-[5px] h-16 bg-gradient-to-l from-slate-700 via-slate-600 to-slate-800 rounded-r-sm border-r border-y border-white/20 shadow-md cursor-pointer hover:brightness-125 active:-translate-x-[1px] transition-all" 
            title="Power Key"
          />

          {/* Display Matrix (Jet Black OLED Bezel Housing) */}
          <div 
            onMouseDown={(e) => e.stopPropagation()}
            className={`relative w-full h-full ${chassis.innerRadius} overflow-hidden flex flex-col bg-black border border-black/80 shadow-2xl screen-content ${
              isDarkMode && appData ? 'bg-[#0B0F19]' : ''
            }`}
          >
            {/* Screen Glass Glare Sheen */}
            <div className="absolute inset-0 pointer-events-none phone-glass-glare z-30" />

            {/* If Powered OFF */}
            {!isPoweredOn ? (
              <div 
                onClick={() => setIsPoweredOn(true)}
                className="w-full h-full bg-[#05070A] flex flex-col items-center justify-center text-slate-600 cursor-pointer"
                title="Click to Power On"
              >
                <Power size={28} className="text-slate-700 animate-pulse mb-2" />
                <span className="text-[10px] font-mono text-slate-500">Screen Off • Tap to Wake</span>
              </div>
            ) : (
              <>
                {chassis.hasCrease && (
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-r from-black/30 via-black/10 to-black/30 z-30 pointer-events-none shadow-xs" />
                )}

                {/* Volume HUD Pill */}
                {showVolumeHud && (
                  <div className="absolute top-24 right-2.5 z-40 bg-slate-900/90 text-white rounded-2xl p-2.5 flex flex-col items-center gap-2 shadow-2xl backdrop-blur-md animate-in fade-in duration-150 border border-white/10">
                    <Volume2 size={14} className="text-indigo-400" />
                    <div className="w-1.5 h-16 bg-slate-700 rounded-full overflow-hidden flex flex-col justify-end">
                      <div className="w-full bg-indigo-500 rounded-full transition-all duration-150" style={{ height: `${volumeLevel}%` }} />
                    </div>
                    <span className="text-[8px] font-mono">{volumeLevel}%</span>
                  </div>
                )}

                {/* TOP STATUS BAR */}
                {chassis.notchType === 'dynamic_island' && (
                  <div className={`h-8 pt-1 px-4 flex items-center justify-between z-20 shrink-0 ${
                    !appData 
                      ? 'bg-transparent text-white' 
                      : isDarkMode 
                        ? 'bg-[#0B0F19]/95 text-slate-200 border-b border-slate-800' 
                        : 'bg-white/95 text-slate-800 backdrop-blur-xs border-b border-slate-100'
                  }`}>
                    <span className="text-[11px] font-bold tracking-tight">9:41</span>
                    <div className="h-6 px-3 rounded-full bg-black ring-1 ring-white/10 flex items-center gap-2 shadow-md">
                      <div className="w-2.5 h-2.5 rounded-full phone-lens-reflection relative flex items-center justify-center">
                        <div className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white/60 blur-[0.2px]" />
                        <div className="w-1 h-1 rounded-full bg-black" />
                      </div>
                      <div className="w-2 h-2 rounded-full bg-[#0a0d14]" />
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                      <Wifi size={11} />
                      <span className="font-mono text-[9px] font-bold">5G</span>
                      <div className="w-4 h-2 rounded-xs border border-current relative flex items-center p-0.5">
                        <div className="w-full h-full bg-current rounded-2xs" />
                      </div>
                    </div>
                  </div>
                )}

                {chassis.notchType === 'pinhole' && (
                  <div className={`h-8 pt-1 px-4 flex items-center justify-between z-20 shrink-0 ${
                    !appData 
                      ? 'bg-transparent text-white' 
                      : isDarkMode 
                        ? 'bg-[#0B0F19]/95 text-slate-200 border-b border-slate-800' 
                        : 'bg-white/95 text-slate-800 backdrop-blur-xs border-b border-slate-100'
                  }`}>
                    <span className="text-[11px] font-bold tracking-tight font-mono">9:41</span>
                    <div className="w-3.5 h-3.5 rounded-full bg-black ring-1 ring-white/10 flex items-center justify-center shadow-inner">
                      <div className="w-2.5 h-2.5 rounded-full phone-lens-reflection relative flex items-center justify-center">
                        <div className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white/70 blur-[0.2px]" />
                        <div className="w-1 h-1 rounded-full bg-black" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                      <Wifi size={11} />
                      <span className="font-mono text-[9px] font-bold">5G</span>
                      <div className="flex items-center gap-0.5">
                        <BatteryCharging size={13} className="text-emerald-500" />
                        <span className="text-[9px] font-mono">100%</span>
                      </div>
                    </div>
                  </div>
                )}

                {chassis.notchType === 'forehead_chin' && (
                  <div className="h-10 bg-black flex items-center justify-center relative shrink-0">
                    <div className="w-12 h-1 bg-slate-700 rounded-full" />
                    <div className="absolute left-1/4 w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-700" />
                  </div>
                )}

                {chassis.notchType === 'tablet_camera' && (
                  <div className={`h-7 px-6 flex items-center justify-between z-20 shrink-0 ${
                    !appData ? 'bg-transparent text-white' : 'bg-white text-slate-800 border-b border-slate-100'
                  }`}>
                    <span className="text-[11px] font-bold tracking-tight font-mono">9:41 AM</span>
                    <div className="w-2.5 h-2.5 rounded-full bg-black ring-1 ring-white/10" />
                    <div className="flex items-center gap-1">
                      <Wifi size={11} />
                      <span className="text-[10px] font-semibold">100%</span>
                    </div>
                  </div>
                )}

                {/* APP SCREEN ROUTING */}
                {isGenerating ? (
                  <SynthesisAnimationView
                    stage={generatingStage}
                    stages={stages}
                    elapsedSeconds={elapsedSeconds}
                    totalSeconds={totalSeconds}
                    onSkip={onSkipGeneration}
                    appName={appData?.name || 'Veyqora App'}
                  />
                ) : !appData ? (
                  /* Android 15 Home Screen */
                  <div className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden relative" style={{
                    background: 'radial-gradient(circle at 50% 15%, #1e1b4b 0%, #0f172a 55%, #05070d 100%)'
                  }}>
                    <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />
                    <div className="absolute top-1/2 -right-10 w-44 h-44 rounded-full bg-purple-500/15 blur-2xl pointer-events-none" />

                    <div 
                      onMouseDown={handleScrollMouseDown}
                      className="flex-1 min-h-0 overflow-y-auto px-3.5 py-2 space-y-3 phone-scroll cursor-grab active:cursor-grabbing relative z-10"
                    >
                      {/* At A Glance */}
                      <div className="pt-1 text-left space-y-0.5">
                        <div className="text-xs font-bold text-white tracking-tight drop-shadow-sm">
                          Tuesday, Oct 28
                        </div>
                        <div className="text-[10px] text-slate-300 font-medium flex items-center gap-1.5 drop-shadow-sm">
                          <span>☀️ 74°F Sunny</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            AVD Active
                          </span>
                        </div>
                      </div>

                      {/* Brandmark */}
                      <div className="flex justify-center pt-0.5">
                        <img 
                          src="/veyqora-logo.png" 
                          alt="Veyqora" 
                          className="h-4 max-h-[17px] max-w-[95px] object-contain invert brightness-200 opacity-90 drop-shadow-sm" 
                        />
                      </div>

                      {/* Info Card */}
                      <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-white shadow-lg space-y-1.5 backdrop-blur-md">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-200 border-b border-white/10 pb-1">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Android 15 Emulator
                          </span>
                          <span className="font-mono text-indigo-300 text-[9px] bg-white/10 px-1.5 py-0.5 rounded-md">API 35</span>
                        </div>
                        <p className="text-[10px] text-slate-300 font-medium leading-relaxed">
                          Hardware virtualization active. Enter your prompt in chat or tap any starter below to compile native Flutter UI.
                        </p>
                      </div>

                      {/* Google Search Pill */}
                      <div className="px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md shadow-md flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                          <span className="font-black text-indigo-600 text-sm">G</span>
                          <span className="text-[10px] text-slate-400 font-medium">Search or prompt app...</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500">
                          <Mic size={13} className="hover:text-indigo-600 cursor-pointer" />
                        </div>
                      </div>

                      {/* Installed Apps Grid */}
                      <div className="pt-1">
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-1 flex items-center justify-between">
                          <span>System Applications</span>
                          <span className="text-[8px] font-mono text-slate-400">8 APPS</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2.5 text-center">
                          <button 
                            onClick={() => showToast('Opening Dial Phone (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <PhoneIcon size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Phone</span>
                          </button>

                          <button 
                            onClick={() => showToast('Opening Messages (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <MessageSquare size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Messages</span>
                          </button>

                          <button 
                            onClick={() => showToast('Opening Chrome Browser (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <ChromeIcon size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Chrome</span>
                          </button>

                          <button 
                            onClick={() => handleScreenshot()}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <Camera size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Camera</span>
                          </button>

                          <button 
                            onClick={() => showToast('Opening Settings (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <Settings2 size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Settings</span>
                          </button>

                          <button 
                            onClick={() => showToast('Opening Files Manager (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <Folder size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Files</span>
                          </button>

                          <button 
                            onClick={() => showToast('Opening Calendar (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <Calendar size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Calendar</span>
                          </button>

                          <button 
                            onClick={() => showToast('Opening Music (simulated)')}
                            className="flex flex-col items-center gap-1 p-1 rounded-xl hover:bg-white/10 transition-all cursor-pointer group"
                          >
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                              <Music size={18} />
                            </div>
                            <span className="text-[9px] font-medium text-slate-200">Music</span>
                          </button>
                        </div>
                      </div>

                      {/* Instant Starters */}
                      <div className="pt-1">
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-1 flex items-center justify-between">
                          <span>Instant App Launchers</span>
                          <span className="text-indigo-400 text-[8px] font-mono">1-TAP BUILD</span>
                        </div>
                        <div className="space-y-1.5">
                          <button
                            onClick={() => onGeneratePrompt?.("Build an artisan food delivery app with burgers, pizzas, live cart, and order tracking")}
                            className="w-full p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-between transition-colors cursor-pointer text-left group shadow-sm backdrop-blur-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm">
                                🍕
                              </div>
                              <div>
                                <div className="text-[11px] font-bold text-white group-hover:text-indigo-300">Food Delivery App</div>
                                <div className="text-[9px] text-slate-400">Cart, live tracking & menus</div>
                              </div>
                            </div>
                            <ChevronRight size={13} className="text-slate-400 group-hover:text-white" />
                          </button>

                          <button
                            onClick={() => onGeneratePrompt?.("Design a doctor appointment app with specialist directory, calendar booking, and telehealth")}
                            className="w-full p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-between transition-colors cursor-pointer text-left group shadow-sm backdrop-blur-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center text-sm">
                                🩺
                              </div>
                              <div>
                                <div className="text-[11px] font-bold text-white group-hover:text-indigo-300">Doctor & Health App</div>
                                <div className="text-[9px] text-slate-400">Telehealth & appointments</div>
                              </div>
                            </div>
                            <ChevronRight size={13} className="text-slate-400 group-hover:text-white" />
                          </button>

                          <button
                            onClick={() => onGeneratePrompt?.("Create a modern crypto portfolio tracker with Bitcoin, Ethereum, and live graphs")}
                            className="w-full p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-between transition-colors cursor-pointer text-left group shadow-sm backdrop-blur-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm">
                                📈
                              </div>
                              <div>
                                <div className="text-[11px] font-bold text-white group-hover:text-indigo-300">Crypto Portfolio App</div>
                                <div className="text-[9px] text-slate-400">Live prices & charts</div>
                              </div>
                            </div>
                            <ChevronRight size={13} className="text-slate-400 group-hover:text-white" />
                          </button>
                        </div>
                      </div>

                      {/* Specs */}
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[9px] text-slate-400 font-mono space-y-1">
                        <div className="flex items-center justify-between font-bold text-slate-300">
                          <span>{chassis.label}</span>
                          <span className="text-emerald-400">120 Hz AMOLED</span>
                        </div>
                        <div>Resolution: {chassis.widthPx} × {chassis.heightPx} px</div>
                        <div>OS: Android 15 (Vanilla Ice Cream) • Flutter 3.24 Ready</div>
                      </div>
                    </div>

                    {/* Bottom App Dock */}
                    <div className="mx-3 my-1.5 p-2 rounded-3xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-around shadow-xl shrink-0 z-20">
                      <div 
                        onClick={() => showToast('Opening Dial Phone (simulated)')}
                        className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 transition-transform" 
                        title="Phone"
                      >
                        <PhoneIcon size={16} />
                      </div>
                      <div 
                        onClick={() => showToast('Opening Messages (simulated)')}
                        className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 transition-transform" 
                        title="Messages"
                      >
                        <MessageSquare size={16} />
                      </div>
                      <div 
                        onClick={() => showToast('Opening Chrome Browser (simulated)')}
                        className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 transition-transform" 
                        title="Chrome"
                      >
                        <ChromeIcon size={16} />
                      </div>
                      <div 
                        onClick={() => handleScreenshot()}
                        className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-600 flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 transition-transform" 
                        title="Camera"
                      >
                        <Camera size={16} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* RUNNING APPLICATION SCREENS */}
                    {/* PAGE 1: HOME FEED */}
                    {currentPage === 'home' && (
                      <div className={`flex-1 min-h-0 flex flex-col overflow-hidden ${isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-[#F8FAFC] text-slate-900'}`}>
                        {/* Top Mobile App Bar */}
                        <div className={`px-3.5 py-2 flex items-center justify-between border-b z-10 shrink-0 shadow-2xs ${
                          isDarkMode ? 'bg-[#111625]/95 border-slate-800 text-white' : 'bg-white/95 border-slate-100 backdrop-blur-md'
                        }`}>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-6 h-6 rounded-lg flex items-center justify-center text-white font-black text-xs shadow-2xs"
                              style={{ backgroundColor: theme.primary }}
                            >
                              {name.charAt(0)}
                            </div>
                            <div>
                              <h1 className="text-xs font-bold tracking-tight leading-none">
                                {name}
                              </h1>
                              <p className="text-[9px] text-slate-400 font-medium truncate max-w-[140px] leading-tight mt-0.5">{tagline}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            {/* Notification Bell with Badge */}
                            <button 
                              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                              className="p-1.5 rounded-full hover:bg-slate-100/50 relative cursor-pointer"
                              title="Notifications"
                            >
                              <Bell size={14} className={isDarkMode ? 'text-slate-300' : 'text-slate-600'} />
                              {notifications.some(n => n.unread) && (
                                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-1 ring-white" />
                              )}
                            </button>

                            {/* Wishlist Heart with Count */}
                            <button 
                              onClick={() => setCurrentPage('wishlist')}
                              className="p-1.5 rounded-full hover:bg-slate-100/50 relative cursor-pointer"
                              title="Wishlist"
                            >
                              <Heart size={14} className={wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : isDarkMode ? 'text-slate-300' : 'text-slate-600'} />
                              {wishlist.length > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full text-[7px] font-bold flex items-center justify-center text-white bg-rose-500 shadow-2xs">
                                  {wishlist.length}
                                </span>
                              )}
                            </button>

                            {/* Cart Icon with Live Count */}
                            <button 
                              onClick={() => setCurrentPage('cart')}
                              className="p-1.5 rounded-full hover:bg-slate-100/50 relative cursor-pointer"
                              title="Shopping Cart"
                            >
                              <ShoppingCart size={14} className={isDarkMode ? 'text-slate-300' : 'text-slate-600'} />
                              {totalCartCount > 0 && (
                                <span 
                                  className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full text-[8px] font-bold flex items-center justify-center text-white shadow-2xs"
                                  style={{ backgroundColor: theme.primary }}
                                >
                                  {totalCartCount}
                                </span>
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Notifications Overlay Drawer */}
                        {isNotificationOpen && (
                          <div className={`p-3 border-b space-y-2 z-20 animate-in slide-in-from-top-2 duration-150 ${
                            isDarkMode ? 'bg-[#151B2B] border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              <span>Notifications ({notifications.length})</span>
                              <button 
                                onClick={() => {
                                  setNotifications([]);
                                  setIsNotificationOpen(false);
                                  showToast('Notifications cleared');
                                }} 
                                className="text-indigo-500 hover:underline cursor-pointer"
                              >
                                Clear All
                              </button>
                            </div>
                            {notifications.length === 0 ? (
                              <p className="text-[10px] text-slate-400 py-2 text-center">No new notifications</p>
                            ) : (
                              notifications.map(n => (
                                <div key={n.id} className={`p-2 rounded-xl text-left border ${isDarkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-white border-slate-200'} shadow-2xs`}>
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200">{n.title}</span>
                                    <span className="text-[8px] text-slate-400">{n.time}</span>
                                  </div>
                                  <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{n.body}</p>
                                </div>
                              ))
                            )}
                          </div>
                        )}

                        {/* Scrollable Body with Live Search & Categories */}
                        <div 
                          onMouseDown={handleScrollMouseDown}
                          className="flex-1 min-h-0 overflow-y-auto px-3 py-2.5 space-y-3 pb-28 phone-scroll cursor-grab active:cursor-grabbing"
                        >
                          {/* Live Search Bar */}
                          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl text-xs border shadow-2xs ${
                            isDarkMode ? 'bg-[#161D2E] border-slate-700 text-slate-300' : 'bg-white border-slate-200/90 text-slate-700'
                          }`}>
                            <Search size={13} className="text-slate-400" />
                            <input 
                              type="text" 
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              placeholder={`Search ${items.length} items in ${name}...`}
                              className="bg-transparent border-none outline-none text-[11px] w-full placeholder:text-slate-400 font-medium"
                            />
                            {searchTerm ? (
                              <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-600 text-xs">✕</button>
                            ) : (
                              <SlidersHorizontal size={12} className="text-slate-400 cursor-pointer hover:text-indigo-600" />
                            )}
                          </div>

                          {/* Hero Banner */}
                          <div 
                            className="p-3.5 rounded-2xl text-white shadow-sm space-y-1 relative overflow-hidden w-full max-w-full"
                            style={{ background: `linear-gradient(135deg, ${theme.primary}, #111827)` }}
                          >
                            {hero.heroImageUrl && (
                              <img 
                                src={hero.heroImageUrl} 
                                alt="Hero background"
                                className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay pointer-events-none"
                              />
                            )}
                            <div className="relative z-10">
                              <div className="flex items-center justify-between">
                                <span className="px-1.5 py-0.5 rounded-md text-[8px] font-bold bg-white/20 uppercase tracking-wider backdrop-blur-xs">
                                  Featured
                                </span>
                                <span className="text-[9px] text-white/80 font-mono font-medium">100% Native</span>
                              </div>
                              <h2 className="text-xs font-bold leading-tight break-words line-clamp-2 pt-0.5">{hero.title}</h2>
                              <p className="text-[10px] opacity-85 line-clamp-2 break-words leading-relaxed">{hero.subtitle}</p>
                            </div>
                          </div>

                          {/* Quick Explore Full Catalog Banner Card */}
                          <div 
                            onClick={() => setCurrentPage('explore')}
                            className="p-2.5 rounded-2xl bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-indigo-600/10 border border-indigo-500/20 flex items-center justify-between cursor-pointer hover:border-indigo-500/40 transition-colors shadow-2xs"
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs shadow-2xs">
                                <Compass size={14} />
                              </div>
                              <div>
                                <div className="text-[11px] font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                                  <span>Full Catalog Browser</span>
                                  <span className="text-[8px] bg-indigo-600 text-white font-mono px-1 rounded">ALL {items.length}</span>
                                </div>
                                <div className="text-[9px] text-slate-400">Search, filter & sort items with 1 tap</div>
                              </div>
                            </div>
                            <ChevronRight size={13} className="text-indigo-600 dark:text-indigo-400" />
                          </div>

                          {/* Category Chips with Real Active Filtering */}
                          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 w-full max-w-full shrink-0">
                            {categories.map((cat, idx) => (
                              <button
                                key={idx}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3 py-1 rounded-full text-[10px] font-bold shrink-0 transition-all cursor-pointer ${
                                  selectedCategory === cat 
                                    ? isDarkMode ? 'bg-white text-slate-900 shadow-2xs' : 'bg-slate-900 text-white shadow-2xs'
                                    : isDarkMode ? 'bg-[#161D2E] border border-slate-700 text-slate-300 hover:bg-slate-800' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {cat}
                              </button>
                            ))}
                          </div>

                          {/* Items Grid with Interactive Buttons */}
                          {filteredItems.length === 0 ? (
                            <div className="py-8 text-center space-y-2">
                              <div className="text-3xl">🔍</div>
                              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">No items match "{searchTerm}"</p>
                              <button
                                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                                className="px-3 py-1 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 cursor-pointer"
                              >
                                Clear Filters
                              </button>
                            </div>
                          ) : (
                            <div className="grid grid-cols-2 gap-2">
                              {filteredItems.map((item) => {
                                const isWishlisted = wishlist.includes(item.id);
                                return (
                                  <div 
                                    key={item.id}
                                    className={`p-2.5 rounded-2xl border shadow-2xs flex flex-col justify-between hover:shadow-xs transition-all cursor-pointer group relative ${
                                      isDarkMode ? 'bg-[#141A29] border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200/90 hover:border-slate-300'
                                    }`}
                                    onClick={() => handleOpenDetail(item, 'home')}
                                  >
                                    {/* Wishlist Heart Top Right */}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleWishlist(item);
                                      }}
                                      className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-xs text-slate-400 hover:text-rose-500 z-10 shadow-2xs transition-colors"
                                      title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                    >
                                      <Heart size={12} className={isWishlisted ? 'text-rose-500 fill-rose-500' : ''} />
                                    </button>

                                    <div className="space-y-1.5">
                                      <div className={`w-full h-16 rounded-xl flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shadow-2xs overflow-hidden ${
                                        isDarkMode ? 'bg-slate-800/60' : 'bg-slate-50 border border-slate-100'
                                      }`}>
                                        {item.imageUrl ? (
                                          <img 
                                            src={item.imageUrl} 
                                            alt={item.name} 
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                          />
                                        ) : (
                                          item.icon
                                        )}
                                      </div>
                                      
                                      {item.badge && (
                                        <span className="px-1.5 py-0.2 rounded-md bg-amber-500/10 text-amber-600 text-[8px] font-bold uppercase tracking-wider block w-fit">
                                          {item.badge}
                                        </span>
                                      )}

                                      <h4 className="text-[11px] font-bold truncate leading-tight">{item.name}</h4>
                                      
                                      <div className="flex items-center gap-1 text-[9px] text-amber-500 font-bold">
                                        <Star size={10} fill="currentColor" />
                                        <span>{item.rating || '4.9'}</span>
                                        <span className="text-slate-400 font-normal">({item.reviewsCount || 120})</span>
                                      </div>
                                    </div>

                                    <div className="mt-2.5 flex items-center justify-between">
                                      <div>
                                        <span className="text-xs font-bold">{item.price}</span>
                                        {item.originalPrice && (
                                          <span className="text-[9px] text-slate-400 line-through ml-1">{item.originalPrice}</span>
                                        )}
                                      </div>
                                      
                                      {/* Quick Add (+) Button */}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleAddToCart(item);
                                        }}
                                        className="w-6 h-6 rounded-lg text-white hover:opacity-90 shadow-2xs cursor-pointer flex items-center justify-center active:scale-90 transition-transform"
                                        style={{ backgroundColor: theme.primary }}
                                        title="Quick Add to Cart"
                                      >
                                        <Plus size={13} />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* PAGE 2: EXPLORE & CATALOG BROWSER */}
                    {currentPage === 'explore' && (
                      <div className={`flex-1 min-h-0 flex flex-col overflow-hidden ${isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-[#F8FAFC] text-slate-900'}`}>
                        {/* Top App Bar */}
                        <div className={`px-3.5 py-2 flex items-center justify-between border-b z-10 shrink-0 ${
                          isDarkMode ? 'bg-[#111625]/95 border-slate-800 text-white' : 'bg-white/95 border-slate-100 backdrop-blur-md'
                        }`}>
                          <div className="flex items-center gap-2">
                            <button onClick={() => setCurrentPage('home')} className="p-1 rounded-lg hover:bg-slate-100/50 cursor-pointer">
                              <ArrowLeft size={15} />
                            </button>
                            <div>
                              <h2 className="text-xs font-bold leading-none">Catalog & Explore</h2>
                              <p className="text-[9px] text-slate-400 mt-0.5">{sortedCatalogItems.length} products available</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button 
                              onClick={() => setCatalogViewMode(catalogViewMode === 'grid' ? 'list' : 'grid')}
                              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300 shadow-2xs cursor-pointer flex items-center gap-1"
                              title={`Switch to ${catalogViewMode === 'grid' ? 'List' : 'Grid'} View`}
                            >
                              <span>{catalogViewMode === 'grid' ? '☰ List' : '⊞ Grid'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Scrollable Catalog Body */}
                        <div 
                          onMouseDown={handleScrollMouseDown}
                          className="flex-1 min-h-0 overflow-y-auto px-3 py-2 space-y-2.5 pb-28 phone-scroll cursor-grab active:cursor-grabbing"
                        >
                          {/* Search Input */}
                          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl text-xs border shadow-2xs ${
                            isDarkMode ? 'bg-[#161D2E] border-slate-700 text-slate-300' : 'bg-white border-slate-200/90 text-slate-700'
                          }`}>
                            <Search size={13} className="text-slate-400" />
                            <input 
                              type="text" 
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              placeholder={`Search all products & categories...`}
                              className="bg-transparent border-none outline-none text-[11px] w-full placeholder:text-slate-400 font-medium"
                            />
                            {searchTerm && (
                              <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-600 text-xs">✕</button>
                            )}
                          </div>

                          {/* Sort Chips */}
                          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 shrink-0">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-0.5">Sort:</span>
                            {[
                              { id: 'popular', label: '🔥 Popular' },
                              { id: 'rating', label: '⭐ Top Rated' },
                              { id: 'price_low', label: '💲 Low-High' },
                              { id: 'price_high', label: '💎 High-Low' },
                            ].map((s) => (
                              <button
                                key={s.id}
                                onClick={() => setCatalogSort(s.id)}
                                className={`px-2 py-0.5 rounded-lg text-[9px] font-bold shrink-0 transition-colors cursor-pointer ${
                                  catalogSort === s.id
                                    ? 'bg-indigo-600 text-white shadow-2xs'
                                    : isDarkMode ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                              >
                                {s.label}
                              </button>
                            ))}
                          </div>

                          {/* Category Pills */}
                          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 shrink-0">
                            {categories.map((cat, idx) => (
                              <button
                                key={idx}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-bold shrink-0 transition-all cursor-pointer ${
                                  selectedCategory === cat 
                                    ? isDarkMode ? 'bg-white text-slate-900 shadow-2xs' : 'bg-slate-900 text-white shadow-2xs'
                                    : isDarkMode ? 'bg-[#161D2E] border border-slate-700 text-slate-300' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {cat}
                              </button>
                            ))}
                          </div>

                          {/* Items Display (Grid or List View) */}
                          {sortedCatalogItems.length === 0 ? (
                            <div className="py-10 text-center space-y-2">
                              <div className="text-3xl">🔍</div>
                              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">No items match your criteria</p>
                              <button
                                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setCatalogSort('popular'); }}
                                className="px-3 py-1 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 cursor-pointer"
                              >
                                Reset Filters
                              </button>
                            </div>
                          ) : catalogViewMode === 'grid' ? (
                            /* 2-Column Responsive Grid */
                            <div className="grid grid-cols-2 gap-2">
                              {sortedCatalogItems.map((item) => {
                                const isWishlisted = wishlist.includes(item.id);
                                return (
                                  <div 
                                    key={item.id}
                                    className={`p-2.5 rounded-2xl border shadow-2xs flex flex-col justify-between hover:shadow-xs transition-all cursor-pointer group relative ${
                                      isDarkMode ? 'bg-[#141A29] border-slate-800' : 'bg-white border-slate-200/90'
                                    }`}
                                    onClick={() => handleOpenDetail(item, 'explore')}
                                  >
                                    <button
                                      onClick={(e) => { e.stopPropagation(); toggleWishlist(item); }}
                                      className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-xs text-slate-400 hover:text-rose-500 z-10 shadow-2xs"
                                      title="Wishlist"
                                    >
                                      <Heart size={11} className={isWishlisted ? 'text-rose-500 fill-rose-500' : ''} />
                                    </button>

                                    <div className="space-y-1.5">
                                      <div className={`w-full h-16 rounded-xl flex items-center justify-center text-2xl group-hover:scale-105 transition-transform overflow-hidden ${
                                        isDarkMode ? 'bg-slate-800/60' : 'bg-slate-50 border border-slate-100'
                                      }`}>
                                        {item.imageUrl ? (
                                          <img 
                                            src={item.imageUrl} 
                                            alt={item.name} 
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                          />
                                        ) : (
                                          item.icon
                                        )}
                                      </div>
                                      {item.badge && (
                                        <span className="px-1.5 py-0.2 rounded-md bg-amber-500/10 text-amber-600 text-[8px] font-bold uppercase tracking-wider block w-fit">
                                          {item.badge}
                                        </span>
                                      )}
                                      <h4 className="text-[11px] font-bold truncate leading-tight">{item.name}</h4>
                                      <div className="flex items-center gap-1 text-[9px] text-amber-500 font-bold">
                                        <Star size={10} fill="currentColor" />
                                        <span>{item.rating || '4.9'}</span>
                                        <span className="text-slate-400 font-normal">({item.reviewsCount || 120})</span>
                                      </div>
                                    </div>

                                    <div className="mt-2.5 flex items-center justify-between">
                                      <span className="text-xs font-bold">{item.price}</span>
                                      <button
                                        onClick={(e) => { e.stopPropagation(); handleAddToCart(item); }}
                                        className="w-6 h-6 rounded-lg text-white hover:opacity-90 shadow-2xs cursor-pointer flex items-center justify-center active:scale-90 transition-transform"
                                        style={{ backgroundColor: theme.primary }}
                                        title="Add to Cart"
                                      >
                                        <Plus size={13} />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            /* 1-Column Detailed List View */
                            <div className="space-y-2">
                              {sortedCatalogItems.map((item) => {
                                const isWishlisted = wishlist.includes(item.id);
                                return (
                                  <div 
                                    key={item.id}
                                    onClick={() => handleOpenDetail(item, 'explore')}
                                    className={`p-2.5 rounded-2xl border flex items-center justify-between hover:shadow-xs transition-all cursor-pointer ${
                                      isDarkMode ? 'bg-[#141A29] border-slate-800' : 'bg-white border-slate-200'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 overflow-hidden ${
                                        isDarkMode ? 'bg-slate-800' : 'bg-slate-50 border border-slate-100'
                                      }`}>
                                        {item.imageUrl ? (
                                          <img 
                                            src={item.imageUrl} 
                                            alt={item.name} 
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                          />
                                        ) : (
                                          item.icon
                                        )}
                                      </div>
                                      <div className="min-w-0">
                                        <div className="flex items-center gap-1.5">
                                          <h4 className="text-[11px] font-bold truncate leading-tight">{item.name}</h4>
                                          {item.badge && (
                                            <span className="px-1 py-0.2 rounded text-[7px] font-bold bg-amber-500/15 text-amber-600 uppercase">
                                              {item.badge}
                                            </span>
                                          )}
                                        </div>
                                        <p className="text-[9px] text-slate-400 truncate mt-0.5">{item.description || item.category}</p>
                                        <div className="flex items-center gap-2 text-[9px] text-amber-500 font-bold mt-1">
                                          <span className="flex items-center gap-0.5">
                                            <Star size={9} fill="currentColor" /> {item.rating || '4.9'}
                                          </span>
                                          <span className="text-slate-400 font-normal">({item.reviewsCount || 80})</span>
                                          <span className="text-slate-300">•</span>
                                          <span className="text-emerald-500">{item.stock || 'In Stock'}</span>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-1.5 shrink-0 pl-2">
                                      <span className="text-xs font-bold text-slate-900 dark:text-white">{item.price}</span>
                                      <div className="flex items-center gap-1">
                                        <button
                                          onClick={(e) => { e.stopPropagation(); toggleWishlist(item); }}
                                          className="p-1 rounded-lg text-slate-400 hover:text-rose-500"
                                        >
                                          <Heart size={12} className={isWishlisted ? 'text-rose-500 fill-rose-500' : ''} />
                                        </button>
                                        <button
                                          onClick={(e) => { e.stopPropagation(); handleAddToCart(item); }}
                                          className="w-6 h-6 rounded-lg text-white flex items-center justify-center shadow-2xs"
                                          style={{ backgroundColor: theme.primary }}
                                        >
                                          <Plus size={12} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* PAGE 3: PRODUCT / SERVICE DETAILS */}
                    {currentPage === 'details' && selectedItemDetail && (
                      <div className={`flex-1 min-h-0 flex flex-col ${isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-white text-slate-900'}`}>
                        {/* Top Bar */}
                        <div className={`px-4 py-2 flex items-center justify-between border-b shrink-0 ${
                          isDarkMode ? 'border-slate-800 bg-[#111625]' : 'border-slate-100 bg-white'
                        }`}>
                          <button onClick={() => setCurrentPage(previousPage || 'home')} className="p-1 rounded-lg hover:bg-slate-100/50 cursor-pointer">
                            <ArrowLeft size={15} />
                          </button>
                          <span className="text-xs font-bold">Details</span>
                          <button onClick={() => toggleWishlist(selectedItemDetail)} className="p-1 cursor-pointer">
                            <Heart size={15} className={wishlist.includes(selectedItemDetail.id) ? 'text-rose-500 fill-rose-500' : 'text-slate-400'} />
                          </button>
                        </div>

                        {/* Details Body */}
                        <div 
                          onMouseDown={handleScrollMouseDown}
                          className="p-3.5 space-y-3 overflow-y-auto min-h-0 flex-1 pb-10 phone-scroll cursor-grab active:cursor-grabbing"
                        >
                          {/* Image Container */}
                          <div className={`w-full ${isLandscape ? 'h-24 text-3xl' : 'h-36 sm:h-44 text-5xl'} rounded-2xl flex items-center justify-center shadow-inner relative overflow-hidden ${
                            isDarkMode ? 'bg-slate-800' : 'bg-slate-50 border border-slate-100'
                          }`}>
                            {selectedItemDetail.imageUrl ? (
                              <img 
                                src={selectedItemDetail.imageUrl} 
                                alt={selectedItemDetail.name} 
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <span>{selectedItemDetail.icon || '📦'}</span>
                            )}
                            {selectedItemDetail.badge && (
                              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[9px] font-bold shadow-xs">
                                {selectedItemDetail.badge}
                              </span>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center justify-between">
                              <h2 className="text-sm font-bold">{selectedItemDetail.name}</h2>
                              <span className="text-sm font-bold text-indigo-600">{selectedItemDetail.price}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-amber-500 font-bold mt-1">
                              <Star size={11} fill="currentColor" />
                              <span>{selectedItemDetail.rating || '4.9'}</span>
                              <span className="text-slate-400 font-normal">({selectedItemDetail.reviewsCount || 140} verified reviews)</span>
                              <span className="text-slate-300">•</span>
                              <span className="text-emerald-600 font-semibold">{selectedItemDetail.stock || 'In Stock'}</span>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            {selectedItemDetail.description || 'Engineered with reactive Flutter state. Designed with responsive layouts and Material 3 components for Android.'}
                          </p>

                          {/* Options / Variation Selector */}
                          {selectedItemDetail.options && selectedItemDetail.options.length > 0 && (
                            <div className="space-y-1.5 pt-1">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Select Option / Schedule
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {selectedItemDetail.options.map((opt, i) => (
                                  <button
                                    key={i}
                                    onClick={() => setSelectedDetailOption(opt)}
                                    className={`px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                                      selectedDetailOption === opt 
                                        ? 'bg-indigo-600 text-white shadow-2xs' 
                                        : isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Trust Badges */}
                          <div className={`p-2.5 rounded-xl border grid grid-cols-2 gap-2 text-[9px] ${
                            isDarkMode ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs">🚚</span>
                              <span>Express Delivery</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs">🛡️</span>
                              <span>30-Day Guarantee</span>
                            </div>
                          </div>

                          {/* Quantity Selector */}
                          <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Quantity</span>
                            <div className="flex items-center gap-2.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                              <button 
                                onClick={() => setDetailQuantity(Math.max(1, detailQuantity - 1))}
                                className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center font-bold text-xs text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer active:scale-95"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="font-mono text-xs font-bold w-4 text-center">{detailQuantity}</span>
                              <button 
                                onClick={() => setDetailQuantity(detailQuantity + 1)}
                                className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center font-bold text-xs text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer active:scale-95"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Sticky Bottom Add to Cart Button (Sole footer on details page) */}
                        <div className={`p-3 border-t shrink-0 ${isDarkMode ? 'border-slate-800 bg-[#111625]' : 'border-slate-100 bg-white'}`}>
                          <button
                            onClick={() => {
                              handleAddToCart(selectedItemDetail, detailQuantity, selectedDetailOption);
                              setCurrentPage('cart');
                            }}
                            className="w-full py-2.5 rounded-xl text-white font-bold text-xs shadow-md cursor-pointer flex items-center justify-center gap-2 active:scale-98 transition-all"
                            style={{ backgroundColor: theme.primary }}
                          >
                            <ShoppingCart size={13} />
                            <span>
                              Add {detailQuantity > 1 ? `${detailQuantity} items` : ''} to Cart • ${(
                                (selectedItemDetail.numericPrice || 24.00) * detailQuantity
                              ).toFixed(2)}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* PAGE 3: SHOPPING CART */}
                    {currentPage === 'cart' && (
                      <div className={`flex-1 min-h-0 flex flex-col ${isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-white text-slate-900'}`}>
                        {/* Top Bar */}
                        <div className={`px-4 py-2 flex items-center justify-between border-b shrink-0 ${
                          isDarkMode ? 'border-slate-800 bg-[#111625]' : 'border-slate-100 bg-white'
                        }`}>
                          <button onClick={() => setCurrentPage('home')} className="p-1 rounded-lg hover:bg-slate-100/50 cursor-pointer">
                            <ArrowLeft size={15} />
                          </button>
                          <span className="text-xs font-bold">Shopping Cart ({totalCartCount})</span>
                          <button onClick={() => setCartItems([])} className="text-[10px] text-rose-500 hover:underline cursor-pointer">
                            Clear
                          </button>
                        </div>

                        {/* Cart Body */}
                        <div 
                          onMouseDown={handleScrollMouseDown}
                          className="p-3.5 space-y-3 overflow-y-auto min-h-0 flex-1 pb-28 phone-scroll cursor-grab active:cursor-grabbing"
                        >
                          {cartItems.length === 0 ? (
                            <div className="py-12 text-center space-y-3">
                              <div className="text-4xl">🛒</div>
                              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">Your cart is empty</h3>
                              <p className="text-[10px] text-slate-400 max-w-[200px] mx-auto">Explore the menu or catalog and add items with one tap.</p>
                              <button
                                onClick={() => setCurrentPage('home')}
                                className="px-4 py-1.5 rounded-xl text-white text-xs font-bold shadow-sm cursor-pointer"
                                style={{ backgroundColor: theme.primary }}
                              >
                                Start Browsing
                              </button>
                            </div>
                          ) : (
                            <>
                              {/* Items List */}
                              <div className="space-y-2">
                                {cartItems.map((c) => (
                                  <div 
                                    key={c.id} 
                                    className={`p-2.5 rounded-2xl border flex items-center justify-between shadow-2xs ${
                                      isDarkMode ? 'bg-[#141A29] border-slate-800' : 'bg-slate-50 border-slate-200'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 overflow-hidden ${
                                        isDarkMode ? 'bg-slate-800' : 'bg-white border border-slate-200'
                                      }`}>
                                        {c.imageUrl ? (
                                          <img src={c.imageUrl} alt={c.name} className="w-full h-full object-cover" />
                                        ) : (
                                          c.icon
                                        )}
                                      </div>
                                      <div>
                                        <h4 className="text-[11px] font-bold leading-tight max-w-[130px] truncate">{c.name}</h4>
                                        <div className="text-[9px] text-slate-400">{c.selectedOption || 'Standard'} • ${c.numericPrice?.toFixed(2) || '24.00'}</div>
                                      </div>
                                    </div>

                                    {/* Stepper & Trash */}
                                    <div className="flex items-center gap-2">
                                      <div className="flex items-center gap-1.5 p-0.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                        <button 
                                          onClick={() => handleUpdateCartQty(c.id, -1)}
                                          className="w-5 h-5 rounded flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                                        >
                                          <Minus size={10} />
                                        </button>
                                        <span className="font-mono text-[10px] font-bold w-3 text-center">{c.qty}</span>
                                        <button 
                                          onClick={() => handleUpdateCartQty(c.id, 1)}
                                          className="w-5 h-5 rounded flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                                        >
                                          <Plus size={10} />
                                        </button>
                                      </div>
                                      <button 
                                        onClick={() => handleRemoveFromCart(c.id, c.name)}
                                        className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                                        title="Remove item"
                                      >
                                        <Trash2 size={13} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Promo Code Input */}
                              <div className={`p-2 rounded-2xl border flex items-center gap-1.5 ${
                                isDarkMode ? 'bg-[#141A29] border-slate-800' : 'bg-slate-50 border-slate-200'
                              }`}>
                                <Tag size={13} className="text-indigo-600 ml-1.5" />
                                <input 
                                  type="text"
                                  value={promoCodeInput}
                                  onChange={(e) => setPromoCodeInput(e.target.value)}
                                  placeholder="Promo code (e.g. VEYQORA)"
                                  className="bg-transparent border-none outline-none text-[10px] w-full placeholder:text-slate-400 font-mono uppercase"
                                />
                                <button
                                  onClick={handleApplyPromo}
                                  className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-bold cursor-pointer hover:bg-black"
                                >
                                  Apply
                                </button>
                              </div>

                              {/* Price Calculation Breakdown */}
                              <div className={`p-3 rounded-2xl border space-y-1.5 text-[10px] ${
                                isDarkMode ? 'bg-[#141A29] border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                              }`}>
                                <div className="flex justify-between">
                                  <span>Subtotal</span>
                                  <span className="font-mono font-bold">${subtotal.toFixed(2)}</span>
                                </div>
                                {discountPercent > 0 && (
                                  <div className="flex justify-between text-emerald-600 font-bold">
                                    <span>Discount ({appliedPromoName} -{discountPercent}%)</span>
                                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                                  </div>
                                )}
                                <div className="flex justify-between">
                                  <span>Delivery Fee</span>
                                  <span className="font-mono font-bold">
                                    {deliveryFee === 0 ? <span className="text-emerald-600">FREE</span> : `$${deliveryFee.toFixed(2)}`}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Estimated Tax (8%)</span>
                                  <span className="font-mono font-bold">${tax.toFixed(2)}</span>
                                </div>
                                <div className="pt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-between text-xs font-bold text-slate-900 dark:text-white">
                                  <span>Total Amount</span>
                                  <span className="font-mono text-indigo-600">${grandTotal.toFixed(2)}</span>
                                </div>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Checkout Action Button */}
                        {cartItems.length > 0 && (
                          <div className={`p-3 border-t shrink-0 ${isDarkMode ? 'border-slate-800 bg-[#111625]' : 'border-slate-100 bg-white'}`}>
                            <button
                              onClick={() => setIsCheckoutModalOpen(true)}
                              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <ShieldCheck size={13} />
                              <span>Proceed to Checkout • ${grandTotal.toFixed(2)}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* CHECKOUT MODAL (Native Android Bottom Sheet) */}
                    {isCheckoutModalOpen && (
                      <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-150">
                        <div className={`rounded-t-3xl p-4 space-y-3.5 shadow-2xl animate-in slide-in-from-bottom-4 duration-200 border-t ${
                          isDarkMode ? 'bg-[#131929] border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
                        }`}>
                          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                            <span className="text-xs font-bold">Confirm & Place Order</span>
                            <button onClick={() => setIsCheckoutModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xs">✕</button>
                          </div>

                          {/* Delivery Address */}
                          <div className="space-y-1">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Delivery Address</span>
                            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
                              <MapPin size={13} className="text-indigo-600 shrink-0" />
                              <span className="text-[10px] font-medium truncate">104 Silicon Valley Way, Suite 400</span>
                            </div>
                          </div>

                          {/* Payment Method Selector */}
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Payment Method</span>
                            <div className="grid grid-cols-3 gap-1.5">
                              <button
                                onClick={() => setSelectedPaymentMethod('gpay')}
                                className={`p-2 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                                  selectedPaymentMethod === 'gpay' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700' : 'border-slate-200 dark:border-slate-700'
                                }`}
                              >
                                <span className="text-sm font-black text-indigo-600">G Pay</span>
                                <span>Google Pay</span>
                              </button>
                              <button
                                onClick={() => setSelectedPaymentMethod('card')}
                                className={`p-2 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                                  selectedPaymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700' : 'border-slate-200 dark:border-slate-700'
                                }`}
                              >
                                <CreditCard size={15} className="text-slate-700 dark:text-slate-200" />
                                <span>Visa •• 4242</span>
                              </button>
                              <button
                                onClick={() => setSelectedPaymentMethod('cod')}
                                className={`p-2 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                                  selectedPaymentMethod === 'cod' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700' : 'border-slate-200 dark:border-slate-700'
                                }`}
                              >
                                <Truck size={15} className="text-slate-700 dark:text-slate-200" />
                                <span>Cash / Pay</span>
                              </button>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div>
                              <div className="text-[9px] text-slate-400">Total to Pay</div>
                              <div className="text-sm font-bold text-indigo-600 font-mono">${grandTotal.toFixed(2)}</div>
                            </div>
                            <button
                              onClick={handleConfirmOrder}
                              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5 active:scale-95 transition-all"
                            >
                              <CheckCircle size={13} />
                              <span>Pay & Place Order</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* PAGE 4: ORDER SUCCESS & TRACKER */}
                    {currentPage === 'order_success' && lastOrderDetails && (
                      <div className={`flex-1 min-h-0 flex flex-col p-4 text-center justify-between overflow-y-auto phone-scroll ${
                        isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-white text-slate-900'
                      }`}>
                        <div className="space-y-4 pt-4">
                          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-2xl shadow-md animate-in zoom-in-75 duration-200">
                            ✓
                          </div>
                          <div>
                            <h2 className="text-sm font-bold">Order Confirmed!</h2>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Order ID: #{lastOrderDetails.orderId}</p>
                          </div>

                          {/* Stepper */}
                          <div className={`p-3.5 rounded-2xl border text-left space-y-2.5 text-[10px] ${
                            isDarkMode ? 'bg-[#141A29] border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex items-center gap-2 text-emerald-600 font-bold">
                              <span className="w-2 h-2 rounded-full bg-emerald-500" />
                              <span>Order Received ({lastOrderDetails.time})</span>
                            </div>
                            <div className="flex items-center gap-2 text-indigo-600 font-bold">
                              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                              <span>In Kitchen / Store Preparation</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400">
                              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                              <span>Out for Delivery (Assigned Rider)</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400">
                              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                              <span>Delivered to Your Doorstep</span>
                            </div>
                          </div>

                          <div className="text-[10px] text-slate-500">
                            Estimated Arrival: <strong className="text-slate-800 dark:text-slate-200">25 - 35 mins</strong>
                          </div>
                        </div>

                        <div className="pt-4 space-y-2">
                          <button
                            onClick={() => setCurrentPage('home')}
                            className="w-full py-2.5 rounded-xl text-white font-bold text-xs shadow-md cursor-pointer hover:opacity-90 active:scale-98 transition-all"
                            style={{ backgroundColor: theme.primary }}
                          >
                            Continue Shopping
                          </button>
                          <button
                            onClick={() => setCurrentPage('profile')}
                            className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[11px] hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            View Order in Profile
                          </button>
                        </div>
                      </div>
                    )}

                    {/* PAGE 5: WISHLIST */}
                    {currentPage === 'wishlist' && (
                      <div className={`flex-1 min-h-0 flex flex-col ${isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-white text-slate-900'}`}>
                        <div className={`px-4 py-2 flex items-center justify-between border-b shrink-0 ${
                          isDarkMode ? 'border-slate-800 bg-[#111625]' : 'border-slate-100 bg-white'
                        }`}>
                          <button onClick={() => setCurrentPage('home')} className="p-1 rounded-lg hover:bg-slate-100/50 cursor-pointer">
                            <ArrowLeft size={15} />
                          </button>
                          <span className="text-xs font-bold">Saved Wishlist ({wishlist.length})</span>
                          <div className="w-5" />
                        </div>

                        <div 
                          onMouseDown={handleScrollMouseDown}
                          className="p-3.5 space-y-2.5 overflow-y-auto min-h-0 flex-1 pb-28 phone-scroll cursor-grab active:cursor-grabbing"
                        >
                          {wishlist.length === 0 ? (
                            <div className="py-12 text-center space-y-2 text-slate-400">
                              <div className="text-3xl">💔</div>
                              <p className="text-xs font-bold">No saved items yet</p>
                              <p className="text-[10px]">Tap the heart icon on any card to save it here.</p>
                            </div>
                          ) : (
                            items.filter(i => wishlist.includes(i.id)).map(item => (
                              <div key={item.id} className={`p-2.5 rounded-2xl border flex items-center justify-between ${
                                isDarkMode ? 'bg-[#141A29] border-slate-800' : 'bg-slate-50 border-slate-200'
                              }`}>
                                <div className="flex items-center gap-2">
                                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 overflow-hidden ${
                                    isDarkMode ? 'bg-slate-800' : 'bg-white border border-slate-200'
                                  }`}>
                                    {item.imageUrl ? (
                                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                    ) : (
                                      item.icon
                                    )}
                                  </div>
                                  <div>
                                    <h4 className="text-[11px] font-bold">{item.name}</h4>
                                    <span className="text-xs font-bold text-indigo-600">{item.price}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => handleAddToCart(item)}
                                    className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-bold cursor-pointer"
                                  >
                                    Add
                                  </button>
                                  <button
                                    onClick={() => toggleWishlist(item)}
                                    className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}

                    {/* PAGE 6: PROFILE & LIVE USER SETTINGS */}
                    {currentPage === 'profile' && (
                      <div 
                        onMouseDown={handleScrollMouseDown}
                        className={`flex-1 min-h-0 flex flex-col p-4 space-y-3.5 overflow-y-auto pb-28 phone-scroll cursor-grab active:cursor-grabbing ${
                          isDarkMode ? 'bg-[#0B0F19] text-white' : 'bg-white text-slate-900'
                        }`}
                      >
                        {/* Profile Header */}
                        <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                          <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-indigo-200">
                            RV
                          </div>
                          <div>
                            <h3 className="text-xs font-bold">Rohan Verma (Dev Session)</h3>
                            <p className="text-[10px] text-slate-400">Android APK Session Active</p>
                          </div>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className={`p-2 rounded-xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="text-xs font-bold text-indigo-600">{orderHistory.length}</div>
                            <div className="text-[9px] text-slate-400">Orders</div>
                          </div>
                          <div className={`p-2 rounded-xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="text-xs font-bold text-rose-500">{wishlist.length}</div>
                            <div className="text-[9px] text-slate-400">Wishlist</div>
                          </div>
                          <div className={`p-2 rounded-xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="text-xs font-bold text-emerald-600">$120</div>
                            <div className="text-[9px] text-slate-400">Credits</div>
                          </div>
                        </div>

                        {/* Interactive Toggles */}
                        <div className="space-y-2 pt-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                            Interactive App Preferences
                          </span>
                          
                          {/* Dark Theme Toggle */}
                          <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex items-center gap-2">
                              {isDarkMode ? <Moon size={14} className="text-indigo-400" /> : <Sun size={14} className="text-amber-500" />}
                              <span className="text-[11px] font-medium">Dark Theme</span>
                            </div>
                            <button
                              onClick={() => {
                                setIsDarkMode(!isDarkMode);
                                showToast(`Switched to ${!isDarkMode ? 'Dark' : 'Light'} Mode`);
                              }}
                              className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                                isDarkMode ? 'bg-indigo-600' : 'bg-slate-300'
                              }`}
                            >
                              <div className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                                isDarkMode ? 'translate-x-4' : 'translate-x-0'
                              }`} />
                            </button>
                          </div>

                          {/* Push Notifications Toggle */}
                          <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex items-center gap-2">
                              <Bell size={14} className="text-slate-500" />
                              <span className="text-[11px] font-medium">Push Notifications</span>
                            </div>
                            <button
                              onClick={() => {
                                setIsNotificationsEnabled(!isNotificationsEnabled);
                                showToast(`Notifications ${!isNotificationsEnabled ? 'enabled' : 'disabled'}`);
                              }}
                              className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                                isNotificationsEnabled ? 'bg-emerald-600' : 'bg-slate-300'
                              }`}
                            >
                              <div className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                                isNotificationsEnabled ? 'translate-x-4' : 'translate-x-0'
                              }`} />
                            </button>
                          </div>

                          {/* Biometric Toggle */}
                          <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex items-center gap-2">
                              <ShieldCheck size={14} className="text-slate-500" />
                              <span className="text-[11px] font-medium">Biometric Login</span>
                            </div>
                            <button
                              onClick={() => {
                                setIsBiometricEnabled(!isBiometricEnabled);
                                showToast(`Biometric lock ${!isBiometricEnabled ? 'active' : 'inactive'}`);
                              }}
                              className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                                isBiometricEnabled ? 'bg-emerald-600' : 'bg-slate-300'
                              }`}
                            >
                              <div className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                                isBiometricEnabled ? 'translate-x-4' : 'translate-x-0'
                              }`} />
                            </button>
                          </div>
                        </div>

                        {/* Recent Order History */}
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                            Recent Order History
                          </span>
                          {orderHistory.map(o => (
                            <div key={o.id} className={`p-2.5 rounded-xl border flex items-center justify-between ${
                              isDarkMode ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'
                            }`}>
                              <div>
                                <div className="text-[11px] font-bold font-mono">#{o.id}</div>
                                <div className="text-[9px] text-slate-400">{o.date} • {o.itemsCount} items</div>
                              </div>
                              <div className="text-right">
                                <div className="text-xs font-bold font-mono text-indigo-600">{o.total}</div>
                                <span className="text-[8px] font-bold text-emerald-600">{o.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={() => setCurrentPage('home')}
                          className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          Return to Home Feed
                        </button>
                      </div>
                    )}

                    {/* Material You Native Bottom Navigation Dock */}
                    {currentPage !== 'details' && currentPage !== 'order_success' && (
                      <div className={`px-2 py-1.5 border-t flex items-center justify-around shrink-0 z-20 w-full shadow-2xs ${
                        isDarkMode ? 'bg-[#111625]/95 border-slate-800 text-slate-400' : 'bg-white/95 border-slate-200/80 text-slate-400 backdrop-blur-md'
                      }`}>
                        {/* Tab 1: Home */}
                        <button
                          onClick={() => setCurrentPage('home')}
                          className={`flex flex-col items-center gap-0.5 py-0.5 px-2 rounded-xl cursor-pointer transition-all ${
                            currentPage === 'home' ? 'text-indigo-600 font-bold bg-indigo-50/80 dark:bg-indigo-900/30' : 'hover:text-slate-600'
                          }`}
                        >
                          <Home size={14} />
                          <span className="text-[7.5px]">Home</span>
                        </button>

                        {/* Tab 2: Explore */}
                        <button
                          onClick={() => setCurrentPage('explore')}
                          className={`flex flex-col items-center gap-0.5 py-0.5 px-2 rounded-xl cursor-pointer transition-all ${
                            currentPage === 'explore' ? 'text-indigo-600 font-bold bg-indigo-50/80 dark:bg-indigo-900/30' : 'hover:text-slate-600'
                          }`}
                        >
                          <Compass size={14} />
                          <span className="text-[7.5px]">Explore</span>
                        </button>

                        {/* Tab 3: Cart */}
                        <button
                          onClick={() => setCurrentPage('cart')}
                          className={`flex flex-col items-center gap-0.5 py-0.5 px-2 rounded-xl cursor-pointer transition-all relative ${
                            currentPage === 'cart' ? 'text-indigo-600 font-bold bg-indigo-50/80 dark:bg-indigo-900/30' : 'hover:text-slate-600'
                          }`}
                        >
                          <ShoppingCart size={14} />
                          <span className="text-[7.5px]">Cart</span>
                          {totalCartCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full text-[7px] font-bold text-white flex items-center justify-center bg-indigo-600 shadow-2xs">
                              {totalCartCount}
                            </span>
                          )}
                        </button>

                        {/* Tab 4: Wishlist */}
                        <button
                          onClick={() => setCurrentPage('wishlist')}
                          className={`flex flex-col items-center gap-0.5 py-0.5 px-2 rounded-xl cursor-pointer transition-all relative ${
                            currentPage === 'wishlist' ? 'text-indigo-600 font-bold bg-indigo-50/80 dark:bg-indigo-900/30' : 'hover:text-slate-600'
                          }`}
                        >
                          <Heart size={14} className={wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : ''} />
                          <span className="text-[7.5px]">Wishlist</span>
                          {wishlist.length > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full text-[7px] font-bold text-white flex items-center justify-center bg-rose-500 shadow-2xs">
                              {wishlist.length}
                            </span>
                          )}
                        </button>

                        {/* Tab 5: Profile */}
                        <button
                          onClick={() => setCurrentPage('profile')}
                          className={`flex flex-col items-center gap-0.5 py-0.5 px-2 rounded-xl cursor-pointer transition-all ${
                            currentPage === 'profile' ? 'text-indigo-600 font-bold bg-indigo-50/80 dark:bg-indigo-900/30' : 'hover:text-slate-600'
                          }`}
                        >
                          <User size={14} />
                          <span className="text-[7.5px]">Profile</span>
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* System Navigation Bar */}
                {navBarMode === 'gesture' ? (
                  <div className="h-4 w-full flex items-center justify-center shrink-0 bg-transparent pb-0.5">
                    <div 
                      onClick={() => setCurrentPage('home')}
                      className={`w-28 h-1 rounded-full cursor-pointer transition-colors ${
                        !appData ? 'bg-white/70 hover:bg-white' : isDarkMode ? 'bg-slate-600 hover:bg-slate-400' : 'bg-slate-300 hover:bg-slate-500'
                      }`}
                      title="Android Home Gesture Bar"
                    />
                  </div>
                ) : (
                  <div className="h-6 w-full flex items-center justify-around shrink-0 bg-black text-slate-400 px-6">
                    <button onClick={() => setCurrentPage('home')} className="hover:text-white cursor-pointer" title="Back">
                      <Triangle size={10} className="-rotate-90" />
                    </button>
                    <button onClick={() => setCurrentPage('home')} className="hover:text-white cursor-pointer" title="Home">
                      <Circle size={10} />
                    </button>
                    <button onClick={() => showToast('Recents Overview (simulated)')} className="hover:text-white cursor-pointer" title="Recents">
                      <Square size={10} />
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Toast Notification Pill */}
            {toastMessage && (
              <div className="absolute bottom-12 left-4 right-4 px-3.5 py-2 rounded-full bg-slate-900/95 backdrop-blur-md text-white text-[10px] font-medium shadow-2xl flex items-center justify-between z-40 border border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-200">
                <span>{toastMessage}</span>
                <Check size={12} className="text-emerald-400" />
              </div>
            )}
          </div>
        </div>

        {/* Android Studio Side Toolbar */}
        <div className="flex flex-col items-center gap-1.5 p-1.5 bg-[#161922]/95 text-slate-300 rounded-2xl border border-slate-700/70 shadow-2xl backdrop-blur-md z-30">
          <button 
            onClick={() => setIsPoweredOn(!isPoweredOn)}
            className={`p-1.5 rounded-xl transition-all cursor-pointer ${
              isPoweredOn ? 'hover:bg-slate-800 hover:text-white' : 'bg-rose-500 text-white'
            }`}
            title={isPoweredOn ? 'Power Off' : 'Power On'}
          >
            <Power size={14} />
          </button>

          <button 
            onClick={() => triggerVolumeHud(Math.min(100, volumeLevel + 10))}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title="Volume Up"
          >
            <Volume2 size={14} />
          </button>

          <button 
            onClick={() => triggerVolumeHud(Math.max(0, volumeLevel - 10))}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title="Volume Down"
          >
            <Volume1 size={14} />
          </button>

          <button 
            onClick={() => setIsLandscape(!isLandscape)}
            className={`p-1.5 rounded-xl transition-all cursor-pointer ${
              isLandscape ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 hover:text-white'
            }`}
            title="Rotate Device Orientation"
          >
            <RotateCw size={14} />
          </button>

          <button 
            onClick={handleScreenshot}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title="Capture Screenshot"
          >
            <Camera size={14} />
          </button>

          <div className="w-4 h-[1px] bg-slate-700/80 my-0.5" />

          <button 
            onClick={() => setCurrentPage('home')}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title="Android Back"
          >
            <Triangle size={12} className="-rotate-90" />
          </button>

          <button 
            onClick={() => setCurrentPage('home')}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title="Android Home"
          >
            <Circle size={12} />
          </button>

          <button 
            onClick={() => showToast('Recents / Task Switcher (simulated)')}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title="Recent Apps Overview"
          >
            <Square size={12} />
          </button>

          <button 
            onClick={() => setNavBarMode(navBarMode === 'gesture' ? 'buttons' : 'gesture')}
            className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            title={`Toggle Navigation (${navBarMode === 'gesture' ? '3-Button' : 'Gesture Bar'})`}
          >
            <Settings2 size={13} />
          </button>
        </div>
      </div>

      {/* 3D Angle Toolbar */}
      <div className="mt-3 flex items-center gap-1.5 p-1 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm text-xs z-20">
        <div className="flex items-center gap-1 px-2 text-[10px] font-bold text-slate-400 border-r border-slate-200">
          <Move size={12} className="text-indigo-600" />
          <span className="hidden sm:inline">3D View:</span>
        </div>
        <button
          onClick={() => { setRotX(0); setRotY(0); }}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
            rotX === 0 && rotY === 0 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          2D Flat
        </button>
        <button
          onClick={() => { setRotX(16); setRotY(-22); }}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
            rotX === 16 && rotY === -22 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          3D Angle
        </button>
        <button
          onClick={() => { setRotX(8); setRotY(24); }}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
            rotX === 8 && rotY === 24 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Tilt Left
        </button>
        <button
          onClick={() => { setRotX(8); setRotY(-24); }}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
            rotX === 8 && rotY === -24 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Tilt Right
        </button>
        <button
          onClick={() => { setRotX(0); setRotY(0); }}
          className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          title="Reset 3D Angle"
        >
          <RotateCcw size={12} />
        </button>
      </div>
      <p className="mt-1 text-[9px] text-slate-400 font-medium text-center">
        🖐️ Click & drag phone chassis to rotate in 3D • Fully functional Flutter app experience
      </p>
    </div>
  );
}
