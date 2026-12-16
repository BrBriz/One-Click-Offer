# Changelog

# Versioning Scheme

We use a **X.X.X.x** versioning system

## [3.1.4] - 2026-12-16
### Fixed
- Mismatch of items from backpack.tf with prefix "The"

## [3.1.3] - 2026-11-17
### Fixed
- Buying multiple items like `Non-Craftable The Festivizer` sent an offer for only one
- Multiple items failed with `Insufficient Metal` when the other side couldn't give change
- Missing trade buttons on `next.backpack.tf` item pages
### Changed
- If not all requested items fit, the offer is sent with fewer and an alert says how many

## [3.1.2] - 2026-10-31
### Added
- DOM attributes for parser scripts to read the offer status:
  - `data-one-click-offer-status`: current offer status
  - `data-one-click-offer-error-id`: error identifier, when an error occurs
  - `data-one-click-offer-error-message`: error description, when an error occurs
  - `data-one-click-offer-count`: number of listed items (no keys/metal) in the sent offer
- See `src/common/enums.js` for supported status values 
- Settings panel for `next.backpack.tf` 

![SettingsButtonNext](/images/SettingPanelOnNextBackpack.png)

## [3.1.1.1] - 2026-10-02
### Changed
- Default Opacity now is 1, instead 0.8, which no more making site content like "grey"

## [3.1.1] - 2026-08-21
### Fixed
- Issue with items `Non-Craftable The ...`
### Changed
- Items name always normalizing by next.backpack.tf style (Removing `The`)

## [3.1.0] - 2026-07-09
### Added
- Support items with attached parts (Buy Order/ Multiple in Sell Order)

### Fixed
- Opacity glitch preventing UI interaction

### Changed
- Settings style
- Settings button moved to user menu

![SettingsButton](/images/SettingsButton.png)

## [3.0.0] - 2026-04-14
### Added
- Added Wallpaper menu changer! (image/gif)
![Wallpaper](/images/Wallpaper.gif)

## [2.1.0] - 2025-07-18
### Added
- Changed settings button
- Fast Sell support! Sometimes backpack.tf takes a long time to create a listing, Fast Sell fixes this and creates a listing via API v2 (Fast Sell support only 1 per time a item to sell).

 ![Fast Sell](/images/FastSell.png)

## [2.0.6] - 2025-06-05
### Fixed
- Fixed metal calculation (again). There should no longer be a problem with metal balancing when exchanging offers for more than 1 item

## [2.0.5] - 2025-06-02
### Added
- Settings panel for API 

### Fixed
- Balance error with half_scrap

## [2.0.4] - 2025-05-16
### Fixed
- Added an additional rebalancer to avoid incorrect metal set
- From now on www.backpack.tf the script also works

## [2.0.3] - 2025-05-15
### Added
- Ability to choose the number of items you want to buy/sell to [next.backpack.tf](https://next.backpack.tf/)

### Fixed
- Takes 1 scrap insted 2 half_scrap in toCurrencyTypes()

## Major [2.0.0] - 2025-04-27
### Addded
- Ability to choose the number of items you want to buy/sell (ONLY [Backpack.tf](https://backpack.tf/))

 ![New sell/buy order ability](/images/NewSellOrderAbility.png)

- Auto rebalancer: If your order was not balanced, the program will reduce your order by 1 item and try to balance it again until it is balanced.
Ex.: The order was for 7 items, the program found only 5 in the seller/buyer's inventory, but was only able to balance on 3 items. The exchange offer will be created with only 3 items.

- Fixed browser logs
### Notice
- next.backpack.tf will also receive an update with this feature, but later.

## [1.6.1.2] - 2025-03-06
### Added
- Use half-scrap items if not enough scrap metal in trade offers.
- Better debug in console(alert)

## [1.5.1.2] - 2025-02-28
### Added 
- Support GetTradeOffers (req. : const SteamAPI = "[API_KEY](https://steamcommunity.com/dev/apikey)";)
- For example: If you already have offers for your things, the program will ignore them when sending an offer. The function only works if SteamAPI is not empty ("").


 ![Lines where need put API_KEY](/images/GetTradeOffers_Lines.png)


- Optimized browser logs

## [1.4.1.2.8] - 2025-01-21
### Added 
- More debug in console ([Issue #2](https://github.com/BrBriz/One-Click-Offer/issues/2))
### UI/UX
- Changed color button to red 

### Fixed
- In big trades script gives more scrap than needed ([Issue #2](https://github.com/BrBriz/One-Click-Offer/issues/2))

## [1.4.0.1] - 2025-01-17
### Added
- More debug in console ([Issue #1](https://github.com/BrBriz/One-Click-Offer/issues/1))

## [1.4.0] - 2025-01-10
### Added
- Supports trade offers that require half of scrap metal

