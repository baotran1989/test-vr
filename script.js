(function(){
    var script = {
 "backgroundPreloadEnabled": true,
 "children": [
  "this.MainViewer",
  "this.Container_11EB0DEF_0525_2ACC_415A_CBB03DCDCA19",
  "this.IconButton_113C6A16_0524_E95D_4162_1A5BB767AD94",
  "this.Container_1190729D_053F_394F_4183_AE7135E5C264",
  "this.TabPanel_26AEF85B_09A2_F6B0_41A3_2A6AE5126382",
  "this.Image_22D032B8_09BE_9BF0_419C_9E15B05952D6",
  "this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1",
  "this.Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2"
 ],
 "id": "rootPlayer",
 "mobileMipmappingEnabled": false,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "start": "this.init(); this.syncPlaylists([this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist,this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist,this.mainPlayList]); if(!this.get('fullscreenAvailable')) { [this.IconButton_05DFFCD9_1E30_687C_41BC_FDA23F60BB6D].forEach(function(component) { component.set('visible', false); }) }",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Player",
 "borderSize": 0,
 "vrPolyfillScale": 0.5,
 "width": "100%",
 "borderRadius": 0,
 "minHeight": 20,
 "propagateClick": false,
 "scripts": {
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "getKey": function(key){  return window[key]; },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "unregisterKey": function(key){  delete window[key]; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "existsKey": function(key){  return key in window; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "registerKey": function(key, value){  window[key] = value; },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; }
 },
 "defaultVRPointer": "laser",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 20,
 "downloadEnabled": true,
 "buttonToggleFullscreen": "this.IconButton_05DFFCD9_1E30_687C_41BC_FDA23F60BB6D",
 "verticalAlign": "top",
 "layout": "absolute",
 "paddingTop": 0,
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "Player448"
 },
 "overflow": "visible",
 "mouseWheelEnabled": true,
 "scrollBarWidth": 10,
 "definitions": [{
 "duration": 1000,
 "class": "SlideOutEffect",
 "id": "effect_94A1EC0B_84EC_0316_41CF_0282E20B0961",
 "easing": "linear",
 "to": "right"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_919250CB_84D4_0316_419C_A84CCE156486",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 25.47,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9557F13A_84D4_0571_41B2_12B27F85BF77",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 79.03,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "1",
 "id": "photo_9473EDFF_84EC_1CEE_41D9_DC8326658230",
 "thumbnailUrl": "media/photo_9473EDFF_84EC_1CEE_41D9_DC8326658230_t.png",
 "width": 2764,
 "image": {
  "levels": [
   {
    "url": "media/photo_9473EDFF_84EC_1CEE_41D9_DC8326658230.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 2545
},
{
 "class": "PlayList",
 "id": "mainPlayList",
 "items": [
  {
   "media": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6",
   "camera": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96",
   "camera": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841",
   "camera": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA",
   "camera": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD",
   "camera": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73",
   "camera": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A",
   "camera": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708",
   "camera": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D",
   "camera": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359",
   "camera": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3",
   "camera": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8",
   "end": "this.trigger('tourEnded')",
   "camera": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  }
 ]
},
{
 "duration": 500,
 "class": "SlideInEffect",
 "id": "effect_6CDE16F8_7FD6_D8B4_41DE_43C6E1E6CF6A",
 "easing": "linear",
 "from": "left"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_95356159_84D4_0532_41D8_A33DF086F2BD",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 162.39,
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -174.33,
   "backwardYaw": -3.01,
   "distance": 1,
   "panorama": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -0.99,
   "backwardYaw": -56.26,
   "distance": 1,
   "panorama": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D",
 "thumbnailUrl": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_t.jpg",
 "label": "TB v\u1ec7 sinh",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8DB58B5F_80C6_099D_41DF_B0A67C059804",
  "this.overlay_8DB5FB5F_80C6_099D_41AF_44BE7106BC2C"
 ]
},
{
 "duration": 0,
 "label": "33",
 "id": "photo_94F8722A_84EC_0716_41B6_59A78A57C67D",
 "thumbnailUrl": "media/photo_94F8722A_84EC_0716_41B6_59A78A57C67D_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94F8722A_84EC_0716_41B6_59A78A57C67D.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1928
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -0.64,
   "backwardYaw": 107.79,
   "distance": 1,
   "panorama": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6",
 "thumbnailUrl": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_t.jpg",
 "label": "S\u1ea3nh - l\u1ec5 t\u00e2n",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8CB61EAF_80C6_08BE_41DF_D5ADCE1E587D"
 ]
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9568213A_84D4_0571_41C8_0A667EEF7EBC",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 110,
  "pitch": 0
 }
},
{
 "duration": 1000,
 "class": "FadeOutEffect",
 "id": "effect_11413176_0524_FBDC_4189_206782C946E4",
 "easing": "linear"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9533D15D_84D4_0532_41D6_2938AF45A754",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 106.96,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_912120FA_84D4_04F6_41DE_CCC7DC6535AD",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -163.73,
  "pitch": 0
 }
},
{
 "duration": 500,
 "class": "SlideInEffect",
 "id": "effect_6FE4CFDC_7FEE_28ED_41AB_2871D774F743",
 "easing": "linear",
 "from": "left"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -14.87,
   "backwardYaw": 171.44,
   "distance": 1,
   "panorama": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 150.17,
   "backwardYaw": 16.27,
   "distance": 1,
   "panorama": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73",
 "thumbnailUrl": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_t.jpg",
 "label": "S\u1ea3nh - l\u1eedng",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8D306152_80CA_19E6_41D5_88CFBFD0D25D",
  "this.overlay_8D30B152_80CA_19E6_41D1_2296510A6A03"
 ]
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_91B290BB_84D4_0376_41D8_9F534C25AD42",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -72.21,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_911170FA_84D4_04F6_41C5_976BD2DE2621",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 179.01,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_95520144_84D4_0512_41C5_191801C2AC55",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 118.34,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "25",
 "id": "photo_94EFF900_84EC_0512_41D4_515B4280ADBC",
 "thumbnailUrl": "media/photo_94EFF900_84EC_0512_41D4_515B4280ADBC_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94EFF900_84EC_0512_41D4_515B4280ADBC.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -100.97,
   "backwardYaw": -121.81,
   "distance": 1,
   "panorama": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -3.01,
   "backwardYaw": -174.33,
   "distance": 1,
   "panorama": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8E24F650_80CA_3BE2_41C6_641EA8864708",
 "thumbnailUrl": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_t.jpg",
 "label": "TB v\u1ec7 sinh",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8E24A650_80CA_3BE2_4191_14740DA2D1C3",
  "this.overlay_8E24B650_80CA_3BE2_41D0_B379D6D2E5A7"
 ]
},
{
 "duration": 0,
 "label": "5",
 "id": "photo_94682340_84EC_0512_41D0_D30304D4EF38",
 "thumbnailUrl": "media/photo_94682340_84EC_0512_41D0_D30304D4EF38_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94682340_84EC_0512_41D0_D30304D4EF38.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 3111
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9143B0EA_84D4_0316_41D9_BF86847D6CEC",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -108.88,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9184F0CB_84D4_0316_41D2_E7F45633C207",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -29.83,
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -73.04,
   "backwardYaw": 71.12,
   "distance": 1,
   "panorama": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD",
 "thumbnailUrl": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_t.jpg",
 "label": "B\u1ebfp 3",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_6CA9E298_7EFE_492B_41C0_9F1307592125",
  "this.overlay_6B060216_7EEA_4927_41AC_A3CA8337A0A9"
 ]
},
{
 "duration": 0,
 "label": "20",
 "id": "photo_94DE0519_84EC_0D32_41D8_B1CAE74ED5A8",
 "thumbnailUrl": "media/photo_94DE0519_84EC_0D32_41D8_B1CAE74ED5A8_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94DE0519_84EC_0D32_41D8_B1CAE74ED5A8.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -82.4,
   "backwardYaw": -77.2,
   "distance": 1,
   "panorama": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8F170000_80CE_1762_41D2_C847FD252CE8",
 "thumbnailUrl": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_t.jpg",
 "label": "WC m\u1eabu",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8F17F000_80CE_1762_41D9_09E687702820"
 ]
},
{
 "duration": 0,
 "label": "11",
 "id": "photo_94C3D12E_84EC_056E_41BA_837381E3BF0A",
 "thumbnailUrl": "media/photo_94C3D12E_84EC_056E_41BA_837381E3BF0A_t.png",
 "width": 2776,
 "image": {
  "levels": [
   {
    "url": "media/photo_94C3D12E_84EC_056E_41BA_837381E3BF0A.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "duration": 0,
 "label": "21",
 "id": "photo_94E85904_84EC_0512_41DC_01CB5ABBE70F",
 "thumbnailUrl": "media/photo_94E85904_84EC_0512_41DC_01CB5ABBE70F_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94E85904_84EC_0512_41DC_01CB5ABBE70F.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1831
},
{
 "label": "Photo Album 1",
 "id": "album_73CD072B_7FEA_59AB_4188_ABEE07DAEBAE",
 "thumbnailUrl": "media/album_73CD072B_7FEA_59AB_4188_ABEE07DAEBAE_t.png",
 "playList": "this.album_73CD072B_7FEA_59AB_4188_ABEE07DAEBAE_AlbumPlayList",
 "class": "PhotoAlbum"
},
{
 "viewerArea": "this.MapViewer",
 "class": "PhotoAlbumPlayer",
 "id": "MapViewerPhotoAlbumPlayer",
 "buttonPrevious": "this.IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3",
 "buttonNext": "this.IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584"
},
{
 "duration": 0,
 "label": "2",
 "id": "photo_8B73730A_84EC_0516_41C7_9EDE0B5E3529",
 "thumbnailUrl": "media/photo_8B73730A_84EC_0516_41C7_9EDE0B5E3529_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_8B73730A_84EC_0516_41C7_9EDE0B5E3529.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 2545
},
{
 "class": "PlayList",
 "id": "playList_91E890A6_84D4_031E_41AF_6D93B2B53710",
 "items": [
  {
   "begin": "this.loopAlbum(this.playList_91E890A6_84D4_031E_41AF_6D93B2B53710, 0)",
   "media": "this.album_73CD072B_7FEA_59AB_4188_ABEE07DAEBAE",
   "class": "PhotoAlbumPlayListItem",
   "player": "this.ViewerAreaLabeled_4AD6E7F4_6C9F_F131_41DA_52B7FE376C00PhotoAlbumPlayer"
  }
 ]
},
{
 "duration": 0,
 "label": "23",
 "id": "photo_94DEB108_84EC_0512_41D9_5062C8D87ABF",
 "thumbnailUrl": "media/photo_94DEB108_84EC_0512_41D9_5062C8D87ABF_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94DEB108_84EC_0512_41D9_5062C8D87ABF.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 2000
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_91AEB0C7_84D4_031E_41A9_C8438584FD3F",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 179.36,
  "pitch": 0
 }
},
{
 "duration": 500,
 "class": "SlideOutEffect",
 "id": "effect_6FE4DFDC_7FEE_28ED_41DF_9370AE7B0FB3",
 "easing": "linear",
 "to": "left"
},
{
 "viewerArea": "this.MainViewer",
 "displayPlaybackBar": true,
 "touchControlMode": "drag_rotation",
 "class": "PanoramaPlayer",
 "id": "MainViewerPanoramaPlayer",
 "gyroscopeVerticalDraggingEnabled": true,
 "mouseControlMode": "drag_acceleration"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8F170000_80CE_1762_41D2_C847FD252CE8_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "31",
 "id": "photo_94DC2B7A_84EC_05F6_41C4_B658701DE8E0",
 "thumbnailUrl": "media/photo_94DC2B7A_84EC_05F6_41C4_B658701DE8E0_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94DC2B7A_84EC_05F6_41C4_B658701DE8E0.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1741
},
{
 "duration": 0,
 "label": "8",
 "id": "photo_946D2957_84EC_053E_41D5_EDE39F670F57",
 "thumbnailUrl": "media/photo_946D2957_84EC_053E_41D5_EDE39F670F57_t.png",
 "width": 2769,
 "image": {
  "levels": [
   {
    "url": "media/photo_946D2957_84EC_053E_41D5_EDE39F670F57.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 2000
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 107.79,
   "backwardYaw": -0.64,
   "distance": 1,
   "panorama": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -70,
   "backwardYaw": -154.53,
   "distance": 1,
   "panorama": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 16.27,
   "backwardYaw": 150.17,
   "distance": 1,
   "panorama": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96",
 "thumbnailUrl": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_t.jpg",
 "label": "S\u1ea3nh - thang b\u1ed9",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8F22665D_80C6_3BE2_41B2_218F9F4DDB3E",
  "this.overlay_8F22765D_80C6_3BE2_41BF_200AEE71233E",
  "this.overlay_8F22365D_80C6_3BE2_41D1_EB8DC3FF823D"
 ]
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_91A7D0BB_84D4_0376_41D2_5453A5C72A30",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 102.8,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -121.81,
   "backwardYaw": -100.97,
   "distance": 1,
   "panorama": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 22.67,
   "backwardYaw": -61.66,
   "distance": 1,
   "panorama": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -77.2,
   "backwardYaw": -82.4,
   "distance": 1,
   "panorama": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 171.44,
   "backwardYaw": -14.87,
   "distance": 1,
   "panorama": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A",
 "thumbnailUrl": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_t.jpg",
 "label": "S\u1ea3nh - l\u1eedng 2",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8D1A3BFC_80CA_08A2_41B1_8DC0AFFFAE3C",
  "this.overlay_8D1A1BFC_80CA_08A2_41CA_8C284A144FDB",
  "this.overlay_8D1AEBFC_80CA_08A2_41DC_3E857E9CE9EE",
  "this.overlay_8D1ADBFC_80CA_08A2_41DA_7651ADA5657D"
 ]
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -17.61,
   "backwardYaw": -8.68,
   "distance": 1,
   "panorama": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -154.53,
   "backwardYaw": -70,
   "distance": 1,
   "panorama": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841",
 "thumbnailUrl": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_t.jpg",
 "label": "B\u1ebfp 1",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8EEFA3E2_80C6_18A6_41DA_6E10D47589ED",
  "this.overlay_8EEF43E2_80C6_18A6_4190_DBF3E26C98D4"
 ]
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "class": "PlayList",
 "id": "DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist",
 "items": [
  {
   "media": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6",
   "camera": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96",
   "camera": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841",
   "camera": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA",
   "camera": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD",
   "camera": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73",
   "camera": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A",
   "camera": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708",
   "camera": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D",
   "camera": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359",
   "camera": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3",
   "camera": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8",
   "camera": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 11, 12)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "begin": "this.setEndToItemIndex(this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist, 12, 0)",
   "media": "this.album_73CD072B_7FEA_59AB_4188_ABEE07DAEBAE",
   "class": "PhotoAlbumPlayListItem",
   "player": "this.MapViewerPhotoAlbumPlayer"
  }
 ]
},
{
 "duration": 0,
 "label": "30",
 "id": "photo_94C507DB_84EC_0D36_41DF_AB64E0E6971B",
 "thumbnailUrl": "media/photo_94C507DB_84EC_0D36_41DF_AB64E0E6971B_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94C507DB_84EC_0D36_41DF_AB64E0E6971B.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "duration": 0,
 "label": "24",
 "id": "photo_94C52521_84EC_0D12_41DB_9F0E75CDF70A",
 "thumbnailUrl": "media/photo_94C52521_84EC_0D12_41DB_9F0E75CDF70A_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94C52521_84EC_0D12_41DB_9F0E75CDF70A.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "duration": 0,
 "label": "22",
 "id": "photo_94E9CCBE_84EC_036E_41BB_4C13A1B52A87",
 "thumbnailUrl": "media/photo_94E9CCBE_84EC_036E_41BB_4C13A1B52A87_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94E9CCBE_84EC_036E_41BB_4C13A1B52A87.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "duration": 500,
 "class": "FadeOutEffect",
 "id": "effect_31F03DA7_2D8E_0ABE_41C0_084E00CFCE1A",
 "easing": "linear"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -56.26,
   "backwardYaw": -0.99,
   "distance": 1,
   "panorama": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359",
 "thumbnailUrl": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_t.jpg",
 "label": "TB v\u1ec7 sinh",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8EB0DDBF_80DE_089E_41DA_6A8132ECB98C",
  "this.overlay_8EB0CDBF_80DE_089E_41B1_809B6C381288"
 ]
},
{
 "class": "PlayList",
 "id": "ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist",
 "items": [
  {
   "media": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6",
   "camera": "this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96",
   "camera": "this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841",
   "camera": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA",
   "camera": "this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD",
   "camera": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73",
   "camera": "this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A",
   "camera": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708",
   "camera": "this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D",
   "camera": "this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359",
   "camera": "this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3",
   "camera": "this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8",
   "camera": "this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist, 11, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  }
 ]
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -61.66,
   "backwardYaw": 22.67,
   "distance": 1,
   "panorama": "this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3",
 "thumbnailUrl": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_t.jpg",
 "label": "Ph\u00f2ng ng\u1ee7 m\u1eabu",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_8FBDFB38_80CA_09A2_41C4_F93153CDCA01"
 ]
},
{
 "duration": 0,
 "label": "10",
 "id": "photo_94FF7D80_84EC_1D12_41A4_9F7DAB33679C",
 "thumbnailUrl": "media/photo_94FF7D80_84EC_1D12_41A4_9F7DAB33679C_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94FF7D80_84EC_1D12_41A4_9F7DAB33679C.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 2000
},
{
 "duration": 1000,
 "class": "FadeOutEffect",
 "id": "effect_31264D1F_2D8A_0B8E_41BA_E0DD20D90881",
 "easing": "linear"
},
{
 "duration": 0,
 "label": "29",
 "id": "photo_94C20429_84EC_0312_41DB_66BA5D12714A",
 "thumbnailUrl": "media/photo_94C20429_84EC_0312_41DB_66BA5D12714A_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94C20429_84EC_0312_41DB_66BA5D12714A.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "26",
 "id": "photo_94D67C95_84EC_0332_41CC_D691E1D3353B",
 "thumbnailUrl": "media/photo_94D67C95_84EC_0332_41CC_D691E1D3353B_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94D67C95_84EC_0332_41CC_D691E1D3353B.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 2000
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9558F149_84D4_0512_419D_2237B687253F",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 97.6,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_917F70DB_84D4_0336_41D1_23F5793BCF6D",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 5.67,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_camera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "3",
 "id": "photo_948F37B2_84EC_0D76_41D0_40819B37BFFD",
 "thumbnailUrl": "media/photo_948F37B2_84EC_0D76_41D0_40819B37BFFD_t.png",
 "width": 2672,
 "image": {
  "levels": [
   {
    "url": "media/photo_948F37B2_84EC_0D76_41D0_40819B37BFFD.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 3111
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_915C70EA_84D4_0316_41B0_A89DA4D0BDE7",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 123.74,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "4",
 "id": "photo_94862D82_84EF_FD16_41CB_B19D59E18025",
 "thumbnailUrl": "media/photo_94862D82_84EF_FD16_41CB_B19D59E18025_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94862D82_84EF_FD16_41CB_B19D59E18025.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 3111
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -8.68,
   "backwardYaw": -17.61,
   "distance": 1,
   "panorama": "this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 71.12,
   "backwardYaw": -73.04,
   "distance": 1,
   "panorama": "this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD"
  }
 ],
 "hfovMin": "150%",
 "hfov": 360,
 "partial": false,
 "id": "panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA",
 "thumbnailUrl": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_t.jpg",
 "label": "B\u1ebfp 2",
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/d/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/d/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/d/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "front": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/f/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/f/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/f/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/u/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/u/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/u/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/r/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/r/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/r/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/b/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/b/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/b/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "left": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/l/0/{row}_{column}.jpg",
      "rowCount": 3,
      "tags": "ondemand",
      "width": 1536,
      "colCount": 3,
      "class": "TiledImageResourceLevel",
      "height": 1536
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/l/1/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0/l/2/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_t.jpg"
  }
 ],
 "vfov": 180,
 "class": "Panorama",
 "overlays": [
  "this.overlay_6F7E390F_7EFE_7B25_41D4_05E217544384",
  "this.overlay_6F16E274_7EFE_C9FB_41DC_26436D3C6717"
 ]
},
{
 "duration": 500,
 "class": "SlideOutEffect",
 "id": "effect_3092EB99_2DBA_0E92_41BB_E62912E91B34",
 "easing": "linear",
 "to": "right"
},
{
 "duration": 1000,
 "class": "FadeOutEffect",
 "id": "effect_308869DB_2DB6_0A95_41BF_036F118FB2EC",
 "easing": "linear"
},
{
 "duration": 0,
 "label": "28",
 "id": "photo_94CAE06F_84EC_03EE_41D0_27906EDBE1C9",
 "thumbnailUrl": "media/photo_94CAE06F_84EC_03EE_41D0_27906EDBE1C9_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94CAE06F_84EC_03EE_41D0_27906EDBE1C9.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1867
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_9133D0EA_84D4_0316_41DD_B114731DD670",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -8.56,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_954D8149_84D4_0512_41C6_5E6580471CE7",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -157.33,
  "pitch": 0
 }
},
{
 "duration": 500,
 "class": "FadeOutEffect",
 "id": "effect_31BD01D3_2D96_1A95_41AE_3BEF325B0AE6",
 "easing": "linear"
},
{
 "duration": 500,
 "class": "SlideInEffect",
 "id": "effect_30866C9C_2D8E_0A93_41BB_D8B7EA70BE19",
 "easing": "linear",
 "from": "left"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_918B20D5_84D4_0332_41D6_20FE3AB409DE",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 58.19,
  "pitch": 0
 }
},
{
 "viewerArea": "this.ViewerAreaLabeled_4AD6E7F4_6C9F_F131_41DA_52B7FE376C00",
 "class": "PhotoAlbumPlayer",
 "id": "ViewerAreaLabeled_4AD6E7F4_6C9F_F131_41DA_52B7FE376C00PhotoAlbumPlayer",
 "buttonPrevious": "this.IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3",
 "buttonNext": "this.IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584"
},
{
 "duration": 500,
 "class": "SlideOutEffect",
 "id": "effect_0D58A362_2DB6_1FB6_41C0_E5131EBE3847",
 "easing": "linear",
 "to": "left"
},
{
 "duration": 500,
 "class": "SlideOutEffect",
 "id": "effect_34817B60_2DFA_0FB2_41C5_A9CE30D9AC04",
 "easing": "linear",
 "to": "left"
},
{
 "duration": 1000,
 "class": "FadeInEffect",
 "id": "effect_11410176_0524_FBDC_4180_9D370551A220",
 "easing": "linear"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_91068104_84D4_0512_41AF_945E25635E1B",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 171.32,
  "pitch": 0
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_95471149_84D4_0512_41C4_698C1913BC8F",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 165.13,
  "pitch": 0
 }
},
{
 "duration": 0,
 "label": "32",
 "id": "photo_94F57F0B_84EC_7D16_41BD_CD353728FDC5",
 "thumbnailUrl": "media/photo_94F57F0B_84EC_7D16_41BD_CD353728FDC5_t.png",
 "width": 2800,
 "image": {
  "levels": [
   {
    "url": "media/photo_94F57F0B_84EC_7D16_41BD_CD353728FDC5.png",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "class": "Photo",
 "height": 1555
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "id": "camera_916CD0DB_84D4_0336_41D2_ACD804502964",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 176.99,
  "pitch": 0
 }
},
{
 "duration": 1000,
 "class": "SlideInEffect",
 "id": "effect_94A1FC0A_84EC_0316_41D0_28052CF3BBE5",
 "easing": "linear",
 "from": "left"
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "MainViewer",
 "left": 0,
 "toolTipPaddingTop": 4,
 "paddingLeft": 0,
 "progressBorderRadius": 0,
 "right": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "class": "ViewerArea",
 "toolTipDisplayTime": 600,
 "toolTipPaddingLeft": 6,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "borderRadius": 0,
 "progressBackgroundColorRatios": [
  0,
  0.23
 ],
 "minHeight": 50,
 "toolTipBorderRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBarBorderColor": "#000000",
 "progressBackgroundColorDirection": "vertical",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 5,
 "minWidth": 100,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#666666",
 "toolTipShadowSpread": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#333333"
 ],
 "progressBackgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": "1.11vmin",
 "toolTipOpacity": 1,
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 12,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#FFFFFF",
 "shadow": false,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "playbackBarRight": 0,
 "toolTipFontWeight": "bold",
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 1,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipShadowVerticalLength": -1,
 "toolTipShadowColor": "#666666",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "paddingRight": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowOpacity": 1,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#996600",
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "bottom": 0,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "displayTooltipInTouchScreens": true,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "click": "this.setComponentVisibility(this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1, false, 0, this.effect_0D58A362_2DB6_1FB6_41C0_E5131EBE3847, 'hideEffect', false)",
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#FFFFFF",
 "playbackBarOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "paddingBottom": 0,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Main Viewer"
 }
},
{
 "children": [
  "this.Image_11D05EEE_052D_E6CD_418C_DFD85A7C3242",
  "this.Image_11E43930_053B_2B55_418F_2090E60F5B45",
  "this.Image_12EA4C8B_056B_2934_4180_18342955869C",
  "this.Image_1FD7BB79_0564_EFD7_4190_B5C58E2B9788",
  "this.Image_124352C9_05DD_979B_4194_1E9AD2175C45",
  "this.Image_203D13BF_09AF_99F0_4199_90236A8F9CFC",
  "this.Container_0E16EAE8_1A74_77A5_41B7_1523E55BFEA9",
  "this.IconButton_05DFFCD9_1E30_687C_41BC_FDA23F60BB6D",
  "this.Container_476B382B_6CA1_1ED7_41D1_F1749520C05B"
 ],
 "height": "100%",
 "id": "Container_11EB0DEF_0525_2ACC_415A_CBB03DCDCA19",
 "left": "0%",
 "backgroundOpacity": 1,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "shadowColor": "#000000",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "paddingRight": 0,
 "width": "3.619%",
 "borderRadius": 0,
 "shadowOpacity": 0.48,
 "borderSize": 0,
 "propagateClick": false,
 "minHeight": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "absolute",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "backgroundColor": [
  "#CCCCCC",
  "#CCCCCC"
 ],
 "shadowHorizontalLength": 1,
 "shadow": true,
 "shadowVerticalLength": 1,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "THANH MENU"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "shadowBlurRadius": 31,
 "shadowSpread": 1
},
{
 "transparencyActive": true,
 "maxHeight": 60,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "IconButton_113C6A16_0524_E95D_4162_1A5BB767AD94",
 "left": "0.06%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "paddingRight": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "width": 60,
 "class": "IconButton",
 "toolTipDisplayTime": 600,
 "toolTipFontStyle": "normal",
 "borderRadius": 0,
 "borderSize": 0,
 "toolTip": "T\u1eaft thanh menu",
 "propagateClick": true,
 "minHeight": 1,
 "toolTipBorderRadius": 3,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "top": "1.75%",
 "minWidth": 1,
 "pressedRollOverIconURL": "skin/IconButton_113C6A16_0524_E95D_4162_1A5BB767AD94_pressed_rollover.png",
 "toolTipBorderColor": "#666666",
 "mode": "toggle",
 "toolTipShadowSpread": 0,
 "click": "if(!this.Container_11EB0DEF_0525_2ACC_415A_CBB03DCDCA19.get('visible')){ this.setComponentVisibility(this.Container_11EB0DEF_0525_2ACC_415A_CBB03DCDCA19, true, 0, this.effect_11410176_0524_FBDC_4180_9D370551A220, 'showEffect', false) } else { this.setComponentVisibility(this.Container_11EB0DEF_0525_2ACC_415A_CBB03DCDCA19, false, 0, this.effect_11413176_0524_FBDC_4189_206782C946E4, 'hideEffect', false) }",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowOpacity": 1,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": 60,
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "pressedIconURL": "skin/IconButton_113C6A16_0524_E95D_4162_1A5BB767AD94_pressed.png",
 "iconURL": "skin/IconButton_113C6A16_0524_E95D_4162_1A5BB767AD94.png",
 "cursor": "hand",
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 60,
 "data": {
  "name": "image button menu"
 }
},
{
 "children": [
  "this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780",
  "this.MapViewer",
  "this.Image_34BDB7FB_2DFA_0696_41C4_A8A53BE06905"
 ],
 "id": "Container_1190729D_053F_394F_4183_AE7135E5C264",
 "left": "4.19%",
 "backgroundOpacity": 0.3,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "borderSize": 0,
 "creationPolicy": "inAdvance",
 "width": "28.951%",
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "absolute",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "visible": false,
 "data": {
  "name": "B\u1ea2NG M\u1eb6T B\u1eb0NG"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "height": "99.781%"
},
{
 "tabsFontWeight": "normal",
 "data": {
  "name": "B\u1ea2NG TH\u00d4NG TIN"
 },
 "tabsBackgroundColorRatios": [
  0,
  0.1,
  0.16,
  0.43,
  0.45,
  0.59,
  0.78,
  1
 ],
 "id": "TabPanel_26AEF85B_09A2_F6B0_41A3_2A6AE5126382",
 "left": "4.4%",
 "tabsFontFamily": "Arial",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "tabsRollOverFontWeight": "bold",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "selectedTabBackgroundColorRatios": [
  0
 ],
 "class": "TabPanel",
 "creationPolicy": "inAdvance",
 "tabsBackgroundColor": [
  "#FF0000",
  "#FF0000",
  "#FF0000",
  "#FF0000",
  "#FF0000",
  "#FF0000",
  "#FF0000",
  "#FFFFFF"
 ],
 "borderRadius": 0,
 "tabsTextDecoration": "none",
 "tabsFontStyle": "normal",
 "tabsFontSize": 12,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "top": "17.63%",
 "tabsPosition": "top",
 "tabsRollOverFontColor": "#000000",
 "selectedTabFontColor": "#000000",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "tabsBackgroundOpacity": 0.21,
 "tabsAlign": "normal",
 "minWidth": 1,
 "pagePaddingRight": 0,
 "pagePaddingBottom": 0,
 "tabsRollOverBackgroundColorRatios": [
  1
 ],
 "height": "63.286%",
 "width": "61.037%",
 "selectedTabBackgroundColor": [
  "#FFFFFF"
 ],
 "tabsRollOverBackgroundColor": [
  "#FFFFFF"
 ],
 "paddingTop": 0,
 "pagePaddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "visible": false,
 "tabsSize": 32,
 "overflow": "visible",
 "selectedTabBackgroundOpacity": 1,
 "scrollBarWidth": 10,
 "pagePaddingLeft": 0,
 "selectedTabFontWeight": "bold",
 "pages": [
  "this.component_3B032AF7_0966_AB70_4170_1BD23DB74262",
  "this.component_39DCCF4C_09A1_6A90_41A3_B663E008CB00"
 ],
 "tabsFontColor": "#333333",
 "tabsRollOverBackgroundOpacity": 0.78
},
{
 "maxHeight": 570,
 "id": "Image_22D032B8_09BE_9BF0_419C_9E15B05952D6",
 "left": "45%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "right": "45%",
 "class": "Image",
 "url": "skin/Image_22D032B8_09BE_9BF0_419C_9E15B05952D6.png",
 "borderRadius": 0,
 "borderSize": 0,
 "propagateClick": false,
 "minHeight": 1,
 "verticalAlign": "middle",
 "bottom": "0.01%",
 "minWidth": 1,
 "paddingTop": 0,
 "height": "6.618%",
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "center",
 "data": {
  "name": "LOGO"
 },
 "maxWidth": 1766
},
{
 "children": [
  "this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD"
 ],
 "height": "99.89%",
 "id": "Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1",
 "left": "4.09%",
 "backgroundOpacity": 0.91,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "shadowColor": "#333333",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "paddingRight": 0,
 "width": "8.866%",
 "borderRadius": 0,
 "shadowOpacity": 0.58,
 "borderSize": 0,
 "propagateClick": false,
 "minHeight": 1,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "absolute",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "shadowHorizontalLength": 9,
 "shadow": true,
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "DS \u0110\u1ecaA DI\u1ec2M "
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "children": [
  "this.Container_4AD607F4_6C9F_F131_41D5_52E29A31D682"
 ],
 "id": "Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2",
 "left": "0%",
 "backgroundOpacity": 0.65,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "borderSize": 0,
 "creationPolicy": "inAdvance",
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "click": "this.setComponentVisibility(this.Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2, false, 0, null, null, false)",
 "backgroundColor": [
  "#666666",
  "#333333"
 ],
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "visible": false,
 "data": {
  "name": "--PHOTOALBUM"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10
},
{
 "transparencyActive": true,
 "maxHeight": 128,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "IconButton_05DFFCD9_1E30_687C_41BC_FDA23F60BB6D",
 "backgroundOpacity": 0,
 "width": 57,
 "paddingRight": 0,
 "right": "0%",
 "toolTipPaddingTop": 4,
 "paddingLeft": 0,
 "class": "IconButton",
 "toolTipDisplayTime": 600,
 "toolTipFontStyle": "normal",
 "toolTipPaddingLeft": 6,
 "borderRadius": 0,
 "borderSize": 0,
 "toolTip": "Fullscreen",
 "propagateClick": false,
 "minHeight": 1,
 "toolTipBorderRadius": 3,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "bottom": "33.07%",
 "minWidth": 1,
 "toolTipBorderColor": "#666666",
 "mode": "toggle",
 "toolTipShadowSpread": 0,
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowOpacity": 1,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": 37.18,
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "IconButton1493"
 },
 "iconURL": "skin/IconButton_05DFFCD9_1E30_687C_41BC_FDA23F60BB6D.png",
 "cursor": "hand",
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 128
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25,
   "image": "this.AnimatedImageResource_903331C9_80DE_18E2_41D9_5D214312EA45",
   "yaw": -174.33,
   "pitch": -28.38,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8DB58B5F_80C6_099D_41DF_B0A67C059804",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708, this.camera_916CD0DB_84D4_0336_41D2_ACD804502964); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -174.33,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -28.38
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 24.45,
   "image": "this.AnimatedImageResource_903361C9_80DE_18E2_41B1_0DE521DA50CB",
   "yaw": -0.99,
   "pitch": -30.64,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8DB5FB5F_80C6_099D_41AF_44BE7106BC2C",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359, this.camera_915C70EA_84D4_0316_41B0_A89DA4D0BDE7); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 24.45,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.99,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_1_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -30.64
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 20.31,
   "image": "this.AnimatedImageResource_8FD2BFEF_80CA_08BE_41D2_8273C1215956",
   "yaw": -0.64,
   "pitch": -30.43,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8CB61EAF_80C6_08BE_41DF_D5ADCE1E587D",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96, this.camera_91B290BB_84D4_0376_41D8_9F534C25AD42); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 20.31,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.64,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -30.43
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 16.03,
   "image": "this.AnimatedImageResource_8FEEBFF0_80CA_08A2_41C1_1E1927C2D9C3",
   "yaw": -14.87,
   "pitch": -16.32,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8D306152_80CA_19E6_41D5_88CFBFD0D25D",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A, this.camera_9133D0EA_84D4_0316_41DD_B114731DD670); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 16.03,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -14.87,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.32
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 11.94,
   "image": "this.AnimatedImageResource_8FE97FF0_80CA_08A2_41CD_DABA26233B65",
   "yaw": 150.17,
   "pitch": -19.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_8D30B152_80CA_19E6_41D1_2296510A6A03",
 "data": {
  "label": "Circle Arrow 04 Right"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96, this.camera_912120FA_84D4_04F6_41DE_CCC7DC6535AD); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 11.94,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 150.17,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_1_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.85
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25.04,
   "image": "this.AnimatedImageResource_8FE83FF1_80CA_08A2_41B1_FBC566CAAA1B",
   "yaw": -3.01,
   "pitch": -22.44,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8E24A650_80CA_3BE2_4191_14740DA2D1C3",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D, this.camera_917F70DB_84D4_0336_41D1_23F5793BCF6D); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25.04,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -3.01,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -22.44
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25.57,
   "image": "this.AnimatedImageResource_8FE8EFF1_80CA_08A2_41D8_CA9E1A9F18CF",
   "yaw": -100.97,
   "pitch": -25.87,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8E24B650_80CA_3BE2_41D0_B379D6D2E5A7",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25.57,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -100.97,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_1_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -25.87
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 19.33,
   "image": "this.AnimatedImageResource_6976C999_7EEA_7B2D_41D9_18560ABEA17C",
   "yaw": 9.23,
   "pitch": -20.1,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6CA9E298_7EFE_492B_41C0_9F1307592125",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 19.33,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 9.23,
   "image": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -20.1
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 15.04,
   "image": "this.AnimatedImageResource_69776C3C_7F1E_596B_419B_694510939433",
   "yaw": -73.04,
   "pitch": -21.63,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6B060216_7EEA_4927_41AC_A3CA8337A0A9",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA, this.camera_9143B0EA_84D4_0316_41D9_BF86847D6CEC); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 15.04,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -73.04,
   "image": {
    "levels": [
     {
      "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -21.63
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 17.76,
   "image": "this.AnimatedImageResource_8FEA8FF2_80CA_08A6_41D5_CDF888B8C9BD",
   "yaw": -82.4,
   "pitch": -30.34,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8F17F000_80CE_1762_41D9_09E687702820",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A, this.camera_91A7D0BB_84D4_0376_41D2_5453A5C72A30); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 17.76,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -82.4,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -30.34
  }
 ]
},
{
 "class": "PhotoPlayList",
 "id": "album_73CD072B_7FEA_59AB_4188_ABEE07DAEBAE_AlbumPlayList",
 "items": [
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.40",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.63"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_9473EDFF_84EC_1CEE_41D9_DC8326658230",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.49",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.43"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_8B73730A_84EC_0516_41C7_9EDE0B5E3529",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.27",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.47"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_948F37B2_84EC_0D76_41D0_40819B37BFFD",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.51",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.46"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94862D82_84EF_FD16_41CB_B19D59E18025",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.54",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.37"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94682340_84EC_0512_41D0_D30304D4EF38",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.61",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.44"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_946D2957_84EC_053E_41D5_EDE39F670F57",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.52",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.71"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94FF7D80_84EC_1D12_41A4_9F7DAB33679C",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.62",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.47"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94C3D12E_84EC_056E_41BA_837381E3BF0A",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.59",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.64"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94DE0519_84EC_0D32_41D8_B1CAE74ED5A8",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.58",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.43"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94E85904_84EC_0512_41DC_01CB5ABBE70F",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.31",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.65"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94E9CCBE_84EC_036E_41BB_4C13A1B52A87",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.49",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.50"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94DEB108_84EC_0512_41D9_5062C8D87ABF",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.46",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.42"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94C52521_84EC_0D12_41DB_9F0E75CDF70A",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.40",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.28"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94EFF900_84EC_0512_41D4_515B4280ADBC",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.44",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.41"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94D67C95_84EC_0332_41CC_D691E1D3353B",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.72",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.74"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94CAE06F_84EC_03EE_41D0_27906EDBE1C9",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.54",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.67"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94C20429_84EC_0312_41DB_66BA5D12714A",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.70",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.51"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94C507DB_84EC_0D36_41DF_AB64E0E6971B",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.34",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.51"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94DC2B7A_84EC_05F6_41C4_B658701DE8E0",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.53",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.40"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94F57F0B_84EC_7D16_41BD_CD353728FDC5",
   "class": "PhotoPlayListItem"
  },
  {
   "camera": {
    "duration": 0,
    "easing": "linear",
    "targetPosition": {
     "x": "0.47",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1.1,
     "y": "0.49"
    },
    "initialPosition": {
     "x": "0.50",
     "class": "PhotoCameraPosition",
     "zoomFactor": 1,
     "y": "0.50"
    },
    "class": "MovementPhotoCamera",
    "scaleMode": "fit_inside"
   },
   "media": "this.photo_94F8722A_84EC_0716_41B6_59A78A57C67D",
   "class": "PhotoPlayListItem"
  }
 ]
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "MapViewer",
 "toolTipPaddingTop": 4,
 "paddingLeft": 0,
 "progressBorderRadius": 0,
 "right": "1.89%",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "class": "ViewerArea",
 "toolTipDisplayTime": 600,
 "toolTipPaddingLeft": 6,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "width": "95.865%",
 "borderRadius": 0,
 "progressBackgroundColorRatios": [
  0,
  0.23
 ],
 "minHeight": 1,
 "toolTipBorderRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBarBorderColor": "#000000",
 "progressBackgroundColorDirection": "vertical",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "minWidth": 1,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#666666",
 "toolTipShadowSpread": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#333333"
 ],
 "progressBackgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "height": "89.414%",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 12,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#FFFFFF",
 "shadow": false,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarRight": 0,
 "toolTipFontWeight": "bold",
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 1,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipShadowVerticalLength": -1,
 "toolTipShadowColor": "#666666",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "paddingRight": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowOpacity": 1,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#996600",
 "playbackBarBackgroundOpacity": 1,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "bottom": "0%",
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "displayTooltipInTouchScreens": true,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#FFFFFF",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "paddingBottom": 0,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "MapViewer"
 }
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "id": "IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3",
 "left": 10,
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "paddingRight": 0,
 "width": "14.22%",
 "class": "IconButton",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 50,
 "borderSize": 0,
 "verticalAlign": "middle",
 "top": "20%",
 "bottom": "20%",
 "mode": "push",
 "minWidth": 50,
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3_rollover.png",
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3_pressed.png",
 "iconURL": "skin/IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3.png",
 "cursor": "hand",
 "maxWidth": 60,
 "data": {
  "name": "IconButton <"
 }
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "id": "IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "paddingRight": 0,
 "right": 10,
 "width": "14.22%",
 "class": "IconButton",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 50,
 "borderSize": 0,
 "verticalAlign": "middle",
 "top": "20%",
 "bottom": "20%",
 "mode": "push",
 "minWidth": 50,
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584_rollover.png",
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584_pressed.png",
 "iconURL": "skin/IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584.png",
 "cursor": "hand",
 "maxWidth": 60,
 "data": {
  "name": "IconButton >"
 }
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25.52,
   "image": "this.AnimatedImageResource_8FED0FF0_80CA_08A2_41D4_E5377B3702EA",
   "yaw": 107.79,
   "pitch": -26.12,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8F22665D_80C6_3BE2_41B2_218F9F4DDB3E",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6, this.camera_91AEB0C7_84D4_031E_41A9_C8438584FD3F); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25.52,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 107.79,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -26.12
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 17.03,
   "image": "this.AnimatedImageResource_8FEDFFF0_80CA_08A2_41DC_1D4E11BD6DE0",
   "yaw": -70,
   "pitch": -20.26,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8F22765D_80C6_3BE2_41BF_200AEE71233E",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841, this.camera_919250CB_84D4_0316_419C_A84CCE156486); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 17.03,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -70,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_1_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -20.26
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 7.28,
   "image": "this.AnimatedImageResource_8FEDAFF0_80CA_08A2_41AC_AD8B9BE4314F",
   "yaw": 16.27,
   "pitch": 1.53,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_8F22365D_80C6_3BE2_41D1_EB8DC3FF823D",
 "data": {
  "label": "Circle Arrow 04 Left-Up"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73, this.camera_9184F0CB_84D4_0316_41D2_E7F45633C207); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 7.28,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 16.27,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_1_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.53
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 18,
   "image": "this.AnimatedImageResource_8FE9EFF1_80CA_08A2_41DD_889907A1D7FE",
   "yaw": 171.44,
   "pitch": -22.42,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8D1A3BFC_80CA_08A2_41B1_8DC0AFFFAE3C",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73, this.camera_95471149_84D4_0512_41C4_698C1913BC8F); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 18,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 171.44,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -22.42
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 16.68,
   "image": "this.AnimatedImageResource_8FE87FF1_80CA_08A2_41D7_A6577B7041E8",
   "yaw": -121.81,
   "pitch": -20.46,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8D1A1BFC_80CA_08A2_41CA_8C284A144FDB",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8E24F650_80CA_3BE2_41C6_641EA8864708, this.camera_9557F13A_84D4_0571_41B2_12B27F85BF77); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 16.68,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -121.81,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -20.46
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 13.08,
   "image": "this.AnimatedImageResource_8FE83FF1_80CA_08A2_41DF_02A99F5BA670",
   "yaw": 22.67,
   "pitch": -17.99,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8D1AEBFC_80CA_08A2_41DC_3E857E9CE9EE",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3, this.camera_95520144_84D4_0512_41C5_191801C2AC55); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 13.08,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 22.67,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_2_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.99
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 19.13,
   "image": "this.AnimatedImageResource_8FEB7FF1_80CA_08A2_41DF_944036721CEF",
   "yaw": -77.2,
   "pitch": -21.6,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8D1ADBFC_80CA_08A2_41DA_7651ADA5657D",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8F170000_80CE_1762_41D2_C847FD252CE8, this.camera_9558F149_84D4_0512_419D_2237B687253F); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 19.13,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -77.2,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_3_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -21.6
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 17.6,
   "image": "this.AnimatedImageResource_8FECCFF0_80CA_08A2_41DF_A6ED29E9AD9E",
   "yaw": -17.61,
   "pitch": -17.99,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8EEFA3E2_80C6_18A6_41DA_6E10D47589ED",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA, this.camera_91068104_84D4_0512_41AF_945E25635E1B); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 17.6,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -17.61,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.99
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 20.15,
   "image": "this.AnimatedImageResource_8FEC8FF0_80CA_08A2_41C9_0E13CD27E58E",
   "yaw": -154.53,
   "pitch": -19,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8EEF43E2_80C6_18A6_4190_DBF3E26C98D4",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96, this.camera_9568213A_84D4_0571_41C8_0A667EEF7EBC); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 20.15,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -154.53,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_1_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25.41,
   "image": "this.AnimatedImageResource_9033C1C9_80DE_18E2_41DD_D24417C0850C",
   "yaw": 31.67,
   "pitch": -26.62,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8EB0DDBF_80DE_089E_41DA_6A8132ECB98C",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25.41,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 31.67,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -26.62
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25.06,
   "image": "this.AnimatedImageResource_903231C9_80DE_18E2_419C_10E00C068797",
   "yaw": -56.26,
   "pitch": -28.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8EB0CDBF_80DE_089E_41B1_809B6C381288",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D, this.camera_911170FA_84D4_04F6_41C5_976BD2DE2621); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25.06,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -56.26,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_1_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -28.13
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 21.77,
   "image": "this.AnimatedImageResource_8FEA2FF2_80CA_08A6_41C8_C219288D3AFA",
   "yaw": -61.66,
   "pitch": -22.98,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8FBDFB38_80CA_09A2_41C4_F93153CDCA01",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A, this.camera_954D8149_84D4_0512_41C6_5E6580471CE7); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 21.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -61.66,
   "image": {
    "levels": [
     {
      "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_1_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -22.98
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 16.72,
   "image": "this.AnimatedImageResource_69765999_7EEA_7B2D_41DC_F02727A60B76",
   "yaw": -8.68,
   "pitch": -18.02,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6F7E390F_7EFE_7B25_41D4_05E217544384",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841, this.camera_95356159_84D4_0532_41D8_A33DF086F2BD); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 16.72,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -8.68,
   "image": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0_HS_0_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.02
  }
 ]
},
{
 "enabledInCardboard": true,
 "items": [
  {
   "hfov": 25.19,
   "image": "this.AnimatedImageResource_69761999_7EEA_7B2D_41D4_8735CA316E39",
   "yaw": 71.12,
   "pitch": -27.58,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_6F16E274_7EFE_C9FB_41DC_26436D3C6717",
 "data": {
  "label": "Circle Point 02b"
 },
 "useHandCursor": true,
 "rollOverDisplay": false,
 "class": "HotspotPanoramaOverlay",
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD, this.camera_9533D15D_84D4_0532_41D6_2938AF45A754); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 25.19,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 71.12,
   "image": {
    "levels": [
     {
      "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0_HS_1_0_0_map.gif",
      "width": 30,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -27.58
  }
 ]
},
{
 "playbackBarBorderColor": "#FFFFFF",
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "ViewerAreaLabeled_4AD6E7F4_6C9F_F131_41DA_52B7FE376C00",
 "left": "8%",
 "toolTipPaddingTop": 4,
 "paddingLeft": 0,
 "progressBorderRadius": 0,
 "right": "8%",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "class": "ViewerArea",
 "toolTipDisplayTime": 600,
 "toolTipPaddingLeft": 6,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "borderRadius": 0,
 "progressBackgroundColorRatios": [
  0,
  0.23
 ],
 "minHeight": 1,
 "toolTipBorderRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "progressBarBorderColor": "#000000",
 "progressBackgroundColorDirection": "vertical",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "minWidth": 1,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#666666",
 "toolTipShadowSpread": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#333333"
 ],
 "progressBackgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontSize": "1.11vmin",
 "height": "100%",
 "toolTipOpacity": 1,
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 12,
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#FFFFFF",
 "shadow": false,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "playbackBarRight": 0,
 "toolTipFontWeight": "bold",
 "playbackBarProgressBorderSize": 0,
 "transitionMode": "blending",
 "toolTipShadowHorizontalLength": 1,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipShadowVerticalLength": -1,
 "show": "this.ViewerAreaLabeled_4AD6E7F4_6C9F_F131_41DA_52B7FE376C00.bind('hide', function(e){ e.source.unbind('hide', arguments.callee, this); this.playList_91E890A6_84D4_031E_41AF_6D93B2B53710.set('selectedIndex', -1); }, this); this.playList_91E890A6_84D4_031E_41AF_6D93B2B53710.set('selectedIndex', 0)",
 "toolTipShadowColor": "#666666",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "paddingRight": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "borderSize": 0,
 "progressLeft": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "playbackBarBorderSize": 0,
 "playbackBarHeadBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowOpacity": 1,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#996600",
 "playbackBarBackgroundOpacity": 1,
 "top": "0%",
 "displayTooltipInTouchScreens": true,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#FFFFFF",
 "playbackBarOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "paddingBottom": 0,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "transitionDuration": 500,
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer photoalbum 1"
 }
},
{
 "maxHeight": 512,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "Image_11D05EEE_052D_E6CD_418C_DFD85A7C3242",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "right": "16.23%",
 "toolTipPaddingTop": 4,
 "width": "65.02%",
 "class": "Image",
 "toolTipDisplayTime": 600,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "url": "skin/Image_11D05EEE_052D_E6CD_418C_DFD85A7C3242.png",
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "toolTip": "M\u1eb7t b\u1eb1ng \u000a\u000a",
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "top": "38.24%",
 "toolTipBorderRadius": 3,
 "toolTipShadowSpread": 0,
 "toolTipBorderColor": "#666666",
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.TabPanel_26AEF85B_09A2_F6B0_41A3_2A6AE5126382, false, 0, this.effect_31BD01D3_2D96_1A95_41AE_3BEF325B0AE6, 'hideEffect', false); this.setComponentVisibility(this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1, false, 0, this.effect_31BD01D3_2D96_1A95_41AE_3BEF325B0AE6, 'hideEffect', false)",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": "5.402%",
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "m\u1eb7t b\u1eb1ng"
 },
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 512
},
{
 "maxHeight": 595,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "Image_11E43930_053B_2B55_418F_2090E60F5B45",
 "left": "0%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "width": "98.333%",
 "class": "Image",
 "toolTipDisplayTime": 600,
 "toolTipShadowOpacity": 1,
 "url": "skin/Image_11E43930_053B_2B55_418F_2090E60F5B45.png",
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "toolTip": "View 360\u000a",
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "top": "25.1%",
 "toolTipBorderRadius": 3,
 "toolTipShadowSpread": 0,
 "toolTipBorderColor": "#666666",
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_1190729D_053F_394F_4183_AE7135E5C264, false, 0, null, null, false); this.setComponentVisibility(this.TabPanel_26AEF85B_09A2_F6B0_41A3_2A6AE5126382, false, 0, null, null, false); this.setComponentVisibility(this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1, false, 0, null, null, false); this.mainPlayList.set('selectedIndex', 0)",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": "3.418%",
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "360"
 },
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 920
},
{
 "maxHeight": 360,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "Image_12EA4C8B_056B_2934_4180_18342955869C",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "right": "10%",
 "toolTipPaddingTop": 4,
 "width": "78.333%",
 "class": "Image",
 "toolTipDisplayTime": 600,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "url": "skin/Image_12EA4C8B_056B_2934_4180_18342955869C.png",
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "toolTip": "Website Bim.Jsc\u000a\u000a",
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "toolTipBorderRadius": 3,
 "bottom": "40.48%",
 "toolTipShadowSpread": 0,
 "toolTipBorderColor": "#666666",
 "minWidth": 1,
 "click": "this.openLink('https://bimjsc.vn/', '_blank')",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": "4.856%",
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "website"
 },
 "cursor": "hand",
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 360
},
{
 "maxHeight": 360,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "Image_1FD7BB79_0564_EFD7_4190_B5C58E2B9788",
 "left": "13.33%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "width": "73.333%",
 "class": "Image",
 "toolTipDisplayTime": 600,
 "toolTipShadowOpacity": 1,
 "url": "skin/Image_1FD7BB79_0564_EFD7_4190_B5C58E2B9788.png",
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "toolTip": "Danh s\u00e1ch ph\u00f2ng \u000a\u000a",
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "top": "30.9%",
 "toolTipBorderRadius": 3,
 "toolTipShadowSpread": 0,
 "toolTipBorderColor": "#666666",
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1, true, 0, this.effect_30866C9C_2D8E_0A93_41BB_D8B7EA70BE19, 'showEffect', false); this.setComponentVisibility(this.Container_1190729D_053F_394F_4183_AE7135E5C264, false, 0, this.effect_31F03DA7_2D8E_0ABE_41C0_084E00CFCE1A, 'hideEffect', false); this.setComponentVisibility(this.TabPanel_26AEF85B_09A2_F6B0_41A3_2A6AE5126382, false, 0, this.effect_31F03DA7_2D8E_0ABE_41C0_084E00CFCE1A, 'hideEffect', false)",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": "4.631%",
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "ds \u0111\u1ecba \u0111i\u1ec3m"
 },
 "cursor": "hand",
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 360
},
{
 "maxHeight": 200,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "Image_124352C9_05DD_979B_4194_1E9AD2175C45",
 "left": "19%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "width": "61.667%",
 "class": "Image",
 "toolTipDisplayTime": 600,
 "toolTipShadowOpacity": 1,
 "url": "skin/Image_124352C9_05DD_979B_4194_1E9AD2175C45.png",
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "toolTip": "\u1ea2nh c\u00f4ng tr\u00ecnh",
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "top": "46.28%",
 "toolTipBorderRadius": 3,
 "toolTipShadowSpread": 0,
 "toolTipBorderColor": "#666666",
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_1190729D_053F_394F_4183_AE7135E5C264, false, 0, this.effect_31264D1F_2D8A_0B8E_41BA_E0DD20D90881, 'hideEffect', false); this.setComponentVisibility(this.TabPanel_26AEF85B_09A2_F6B0_41A3_2A6AE5126382, false, 0, this.effect_31264D1F_2D8A_0B8E_41BA_E0DD20D90881, 'hideEffect', false); this.setComponentVisibility(this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1, false, 0, this.effect_31264D1F_2D8A_0B8E_41BA_E0DD20D90881, 'hideEffect', false); if(!this.Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2.get('visible')){ this.setComponentVisibility(this.Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2, true, 0, this.effect_94A1FC0A_84EC_0316_41D0_28052CF3BBE5, 'showEffect', false) } else { this.setComponentVisibility(this.Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2, false, 0, this.effect_94A1EC0B_84EC_0316_41CF_0282E20B0961, 'hideEffect', false) }",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": "4.851%",
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "h\u00ecnh \u1ea3nh ct"
 },
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 200
},
{
 "maxHeight": 898,
 "toolTipShadowColor": "#666666",
 "toolTipShadowVerticalLength": -1,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "Image_203D13BF_09AF_99F0_4199_90236A8F9CFC",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "right": "18.92%",
 "toolTipPaddingTop": 4,
 "width": "61.667%",
 "class": "Image",
 "toolTipDisplayTime": 600,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "url": "skin/Image_203D13BF_09AF_99F0_4199_90236A8F9CFC.png",
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "toolTip": "TT c\u00f4ng tr\u00ecnh\u000a\u000a",
 "propagateClick": true,
 "minHeight": 1,
 "borderSize": 0,
 "toolTipFontFamily": "Arial",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "top": "18.27%",
 "toolTipBorderRadius": 3,
 "toolTipShadowSpread": 0,
 "toolTipBorderColor": "#666666",
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_1190729D_053F_394F_4183_AE7135E5C264, false, 0, this.effect_308869DB_2DB6_0A95_41BF_036F118FB2EC, 'hideEffect', false); this.setComponentVisibility(this.Container_31F9B752_0963_9AB0_41A3_6A81D331C3C1, false, 0, this.effect_308869DB_2DB6_0A95_41BF_036F118FB2EC, 'hideEffect', false)",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "toolTipBackgroundColor": "#000000",
 "paddingTop": 0,
 "toolTipShadowBlurRadius": 12,
 "toolTipTextShadowColor": "#FFFFFF",
 "height": "3.308%",
 "shadow": false,
 "paddingBottom": 0,
 "toolTipFontColor": "#FFFFFF",
 "horizontalAlign": "center",
 "toolTipFontWeight": "bold",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "data": {
  "name": "info"
 },
 "toolTipShadowHorizontalLength": 1,
 "maxWidth": 896
},
{
 "id": "Container_0E16EAE8_1A74_77A5_41B7_1523E55BFEA9",
 "left": "0%",
 "backgroundOpacity": 0.87,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "borderSize": 0,
 "width": "100%",
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "Container8436"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "height": "1.764%"
},
{
 "id": "Container_476B382B_6CA1_1ED7_41D1_F1749520C05B",
 "left": "0%",
 "backgroundOpacity": 0.87,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "borderSize": 0,
 "width": "100%",
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "absolute",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "Container8436"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "height": "1.764%"
},
{
 "popUpBorderRadius": 0,
 "fontFamily": "Arial",
 "id": "DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780",
 "left": "4.09%",
 "backgroundOpacity": 0.88,
 "paddingLeft": 5,
 "popUpFontColor": "#000000",
 "paddingRight": 5,
 "popUpBackgroundColor": "#FFFFFF",
 "width": "75.208%",
 "class": "DropDown",
 "borderSize": 2,
 "popUpBackgroundOpacity": 0.88,
 "playList": "this.DropDown_112F03BD_053D_3F4F_411D_CBDDA944F780_playlist",
 "borderRadius": 4,
 "minHeight": 20,
 "selectedPopUpBackgroundColor": "#666666",
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "top": "2.46%",
 "borderColor": "#000000",
 "popUpGap": 0,
 "data": {
  "name": "DropDown1204"
 },
 "minWidth": 200,
 "fontSize": 14,
 "popUpShadow": false,
 "fontColor": "#333333",
 "popUpShadowBlurRadius": 6,
 "backgroundColorDirection": "vertical",
 "popUpShadowOpacity": 0,
 "paddingTop": 0,
 "backgroundColor": [
  "#FFFFFF"
 ],
 "gap": 0,
 "shadow": false,
 "paddingBottom": 0,
 "arrowColor": "#8A8A8A",
 "popUpShadowSpread": 1,
 "fontWeight": "normal",
 "fontStyle": "normal",
 "textDecoration": "none",
 "arrowBeforeLabel": false,
 "popUpShadowColor": "#000000",
 "height": "6.024%",
 "rollOverPopUpBackgroundColor": "#CCCCCC"
},
{
 "maxHeight": 58,
 "id": "Image_34BDB7FB_2DFA_0696_41C4_A8A53BE06905",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "right": "5.21%",
 "width": "8.75%",
 "class": "Image",
 "url": "skin/Image_34BDB7FB_2DFA_0696_41C4_A8A53BE06905.png",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "verticalAlign": "middle",
 "top": "2.84%",
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Container_1190729D_053F_394F_4183_AE7135E5C264, false, 0, this.effect_34817B60_2DFA_0FB2_41C5_A9CE30D9AC04, 'hideEffect', false)",
 "paddingTop": 0,
 "height": "5.148%",
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "center",
 "data": {
  "name": "Image23925"
 },
 "maxWidth": 58
},
{
 "children": [
  "this.HTMLText_2477FFD8_09BE_E9B0_419F_D3F66EED12B6",
  "this.Image_34ED30B1_2DF6_3A95_41BC_08EE7DDFD84A"
 ],
 "id": "component_3B032AF7_0966_AB70_4170_1BD23DB74262",
 "backgroundOpacity": 1,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "TabPanelPage",
 "borderSize": 0,
 "width": "100%",
 "borderRadius": 0,
 "minHeight": 20,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 20,
 "verticalAlign": "top",
 "label": "TH\u00d4NG TIN",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "TAB TH\u00d4NG TIN"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "height": "100%"
},
{
 "children": [
  "this.Image_34E8FFAA_2D8A_06B6_41C2_05A871BC7424",
  "this.HTMLText_34CFDCD0_2D8A_0A92_41C5_41742724BC6F"
 ],
 "id": "component_39DCCF4C_09A1_6A90_41A3_B663E008CB00",
 "backgroundOpacity": 1,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "TabPanelPage",
 "borderSize": 0,
 "width": "100%",
 "borderRadius": 0,
 "minHeight": 20,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 20,
 "verticalAlign": "top",
 "label": "V\u1eca TR\u00cd",
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "layout": "absolute",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "gap": 10,
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "TAB M\u1eb6T B\u1eb0NG"
 },
 "overflow": "scroll",
 "scrollBarWidth": 10,
 "height": "100%"
},
{
 "itemThumbnailShadowColor": "#000000",
 "id": "ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD",
 "left": "0%",
 "backgroundOpacity": 0,
 "paddingLeft": 20,
 "scrollBarColor": "#FFFFFF",
 "itemThumbnailWidth": 75,
 "paddingRight": 20,
 "itemLabelFontStyle": "normal",
 "scrollBarVisible": "rollOver",
 "playList": "this.ThumbnailList_332A435B_0961_9AB0_416B_26781CE522BD_playlist",
 "scrollBarOpacity": 0.5,
 "itemLabelHorizontalAlign": "center",
 "class": "ThumbnailList",
 "itemThumbnailShadowVerticalLength": 3,
 "itemMode": "normal",
 "itemThumbnailOpacity": 1,
 "borderRadius": 5,
 "minHeight": 1,
 "selectedItemLabelFontWeight": "bold",
 "itemLabelFontWeight": "bold",
 "propagateClick": false,
 "itemLabelFontFamily": "Arial",
 "borderSize": 0,
 "itemThumbnailShadowBlurRadius": 4,
 "itemLabelTextDecoration": "none",
 "verticalAlign": "top",
 "top": "4.3%",
 "width": "99.127%",
 "scrollBarMargin": 2,
 "itemBorderRadius": 0,
 "height": "82.34%",
 "itemVerticalAlign": "middle",
 "itemThumbnailShadowOpacity": 0.8,
 "itemThumbnailScaleMode": "fit_outside",
 "itemLabelFontSize": 14,
 "minWidth": 1,
 "itemPaddingLeft": 3,
 "itemLabelFontColor": "#000000",
 "itemHorizontalAlign": "center",
 "itemLabelPosition": "bottom",
 "layout": "vertical",
 "itemBackgroundOpacity": 0,
 "gap": 10,
 "itemThumbnailHeight": 75,
 "itemThumbnailShadowHorizontalLength": 3,
 "itemOpacity": 1,
 "itemBackgroundColorDirection": "vertical",
 "paddingTop": 10,
 "itemBorderSize": 0,
 "itemThumbnailBorderRadius": 0,
 "itemPaddingRight": 3,
 "shadow": false,
 "itemThumbnailShadow": true,
 "paddingBottom": 10,
 "itemPaddingTop": 3,
 "horizontalAlign": "left",
 "itemBackgroundColor": [],
 "itemPaddingBottom": 3,
 "itemLabelGap": 5,
 "data": {
  "name": "ThumbnailList1355"
 },
 "scrollBarWidth": 10,
 "itemBackgroundColorRatios": [],
 "itemThumbnailShadowSpread": 1
},
{
 "children": [
  "this.Container_4AD6F7F4_6C9F_F131_41D8_547DF1579AB0"
 ],
 "id": "Container_4AD607F4_6C9F_F131_41D5_52E29A31D682",
 "left": "0%",
 "backgroundOpacity": 0.4,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "shadowOpacity": 0.3,
 "right": "0%",
 "borderRadius": 0,
 "borderSize": 0,
 "propagateClick": false,
 "minHeight": 1,
 "shadowColor": "#000000",
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "verticalAlign": "top",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "gap": 10,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "shadowHorizontalLength": 0,
 "shadow": true,
 "shadowVerticalLength": 0,
 "paddingBottom": 0,
 "horizontalAlign": "center",
 "data": {
  "name": "Global"
 },
 "overflow": "visible",
 "scrollBarWidth": 10,
 "shadowBlurRadius": 25,
 "shadowSpread": 1
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_903331C9_80DE_18E2_41D9_5D214312EA45",
 "levels": [
  {
   "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_903361C9_80DE_18E2_41B1_0DE521DA50CB",
 "levels": [
  {
   "url": "media/panorama_8DB59B5F_80C6_099D_41A1_9A9097F5080D_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FD2BFEF_80CA_08BE_41D2_8273C1215956",
 "levels": [
  {
   "url": "media/panorama_8CB7FEAE_80C6_08BE_41D6_8D5BA90D5AB6_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEEBFF0_80CA_08A2_41C1_1E1927C2D9C3",
 "levels": [
  {
   "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FE97FF0_80CA_08A2_41CD_DABA26233B65",
 "levels": [
  {
   "url": "media/panorama_8D307152_80CA_19E6_41D0_A7DBA3889F73_1_HS_3_0.png",
   "width": 536,
   "class": "ImageResourceLevel",
   "height": 804
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FE83FF1_80CA_08A2_41B1_FBC566CAAA1B",
 "levels": [
  {
   "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FE8EFF1_80CA_08A2_41D8_CA9E1A9F18CF",
 "levels": [
  {
   "url": "media/panorama_8E24F650_80CA_3BE2_41C6_641EA8864708_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_6976C999_7EEA_7B2D_41D9_18560ABEA17C",
 "levels": [
  {
   "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_69776C3C_7F1E_596B_419B_694510939433",
 "levels": [
  {
   "url": "media/panorama_74BC468C_7EEE_C92B_41CE_61A4D0EC94BD_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEA8FF2_80CA_08A6_41D5_CDF888B8C9BD",
 "levels": [
  {
   "url": "media/panorama_8F170000_80CE_1762_41D2_C847FD252CE8_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FED0FF0_80CA_08A2_41D4_E5377B3702EA",
 "levels": [
  {
   "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEDFFF0_80CA_08A2_41DC_1D4E11BD6DE0",
 "levels": [
  {
   "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEDAFF0_80CA_08A2_41AC_AD8B9BE4314F",
 "levels": [
  {
   "url": "media/panorama_8F23965D_80C6_3BE2_41D3_22D959D4EE96_1_HS_2_0.png",
   "width": 536,
   "class": "ImageResourceLevel",
   "height": 804
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FE9EFF1_80CA_08A2_41DD_889907A1D7FE",
 "levels": [
  {
   "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FE87FF1_80CA_08A2_41D7_A6577B7041E8",
 "levels": [
  {
   "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FE83FF1_80CA_08A2_41DF_02A99F5BA670",
 "levels": [
  {
   "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEB7FF1_80CA_08A2_41DF_944036721CEF",
 "levels": [
  {
   "url": "media/panorama_8D1A2BFC_80CA_08A2_41D1_4C7FF2E2636A_1_HS_3_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FECCFF0_80CA_08A2_41DF_A6ED29E9AD9E",
 "levels": [
  {
   "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEC8FF0_80CA_08A2_41C9_0E13CD27E58E",
 "levels": [
  {
   "url": "media/panorama_8EEFB3E2_80C6_18A6_41DD_2E81F1B18841_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_9033C1C9_80DE_18E2_41DD_D24417C0850C",
 "levels": [
  {
   "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_903231C9_80DE_18E2_419C_10E00C068797",
 "levels": [
  {
   "url": "media/panorama_8EB0BDBF_80DE_089E_41DB_B87DB6D39359_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_8FEA2FF2_80CA_08A6_41C8_C219288D3AFA",
 "levels": [
  {
   "url": "media/panorama_8FBA1B38_80CA_09A2_41D4_82B4604563E3_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_69765999_7EEA_7B2D_41DC_F02727A60B76",
 "levels": [
  {
   "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_69761999_7EEA_7B2D_41D4_8735CA316E39",
 "levels": [
  {
   "url": "media/panorama_74B53350_7EEE_CF3B_41B8_FA5688ACE0BA_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 930
  }
 ]
},
{
 "id": "HTMLText_2477FFD8_09BE_E9B0_419F_D3F66EED12B6",
 "backgroundOpacity": 0,
 "paddingLeft": 10,
 "scrollBarColor": "#000000",
 "paddingRight": 10,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "HTMLText",
 "right": "0%",
 "width": "43.577%",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 3,
 "top": "0%",
 "borderColor": "#000000",
 "scrollBarMargin": 2,
 "minWidth": 1,
 "paddingTop": 10,
 "height": "100%",
 "shadow": false,
 "paddingBottom": 10,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:40px;font-family:Tahoma, Geneva, sans-serif;\"><B>THE</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:40px;font-family:Tahoma, Geneva, sans-serif;\"><B>OASIS</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:40px;font-family:Tahoma, Geneva, sans-serif;\"><B>HOUSE.</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:15px;\"><BR STYLE=\"letter-spacing:0px;color:#000000;font-size:12px;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:15px;\"><BR STYLE=\"letter-spacing:0px;color:#000000;font-size:12px;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:15px;font-family:Tahoma, Geneva, sans-serif;\">Ph\u01b0\u01a1ng \u00e1n thi\u1ebft k\u1ebf \u00fd t\u01b0\u1edfng cho anh ch\u1ee7 \u0111\u1ea7u t\u01b0 tr\u1ebb c\u00f3 gu th\u1ea9m m\u1ef9 cao c\u1ea7n \u0111\u1ea3m b\u1ea3o s\u1ef1 \u0111\u1ed9c \u0111\u00e1o, tinh t\u1ebf v\u00e0 \u0111a d\u1ea1ng g\u00f3c nh\u00ecn. S\u1eed d\u1ee5ng h\u00ecnh kh\u1ed1i ki\u1ebfn tr\u00fac m\u1ea1nh m\u1ebd v\u00e0 m\u1ea3ng xanh trang tr\u00ed. C\u00e1c \u00f4 l\u01b0\u1edbi v\u00e0 ban c\u00f4ng c\u00e2y xanh t\u1ea1o \u0111i\u1ec3m nh\u1ea5n \u0111\u1ed9c \u0111\u00e1o, mang l\u1ea1i s\u1ef1 c\u00e2n b\u1eb1ng gi\u1eefa kh\u00f4ng gian s\u1ed1ng v\u00e0 thi\u00ean nhi\u00ean.</SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText1580"
 },
 "scrollBarWidth": 10
},
{
 "maxHeight": 1154,
 "id": "Image_34ED30B1_2DF6_3A95_41BC_08EE7DDFD84A",
 "left": "0%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "width": "59.486%",
 "class": "Image",
 "url": "skin/Image_34ED30B1_2DF6_3A95_41BC_08EE7DDFD84A.png",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "verticalAlign": "middle",
 "top": "0%",
 "minWidth": 1,
 "paddingTop": 0,
 "height": "100%",
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "center",
 "data": {
  "name": "Image26842"
 },
 "maxWidth": 1039
},
{
 "maxHeight": 776,
 "id": "Image_34E8FFAA_2D8A_06B6_41C2_05A871BC7424",
 "left": "0%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "width": "100%",
 "class": "Image",
 "url": "skin/Image_34E8FFAA_2D8A_06B6_41C2_05A871BC7424.png",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "verticalAlign": "middle",
 "bottom": "0%",
 "minWidth": 1,
 "paddingTop": 0,
 "height": "85.74%",
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "center",
 "data": {
  "name": "Image27174"
 },
 "maxWidth": 1226
},
{
 "id": "HTMLText_34CFDCD0_2D8A_0A92_41C5_41742724BC6F",
 "left": "0%",
 "backgroundOpacity": 0,
 "paddingLeft": 10,
 "scrollBarColor": "#000000",
 "paddingRight": 10,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "HTMLText",
 "width": "100%",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "top": "3.47%",
 "scrollBarMargin": 2,
 "minWidth": 1,
 "paddingTop": 10,
 "height": "36.563%",
 "shadow": false,
 "paddingBottom": 10,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:center;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:15px;font-family:Tahoma, Geneva, sans-serif;\"><B>Khu d\u00e2n c\u01b0 K1, ph\u01b0\u1eddng Thanh S\u01a1n, TP Phan Rang - Th\u00e1p Ch\u00e0m, t\u1ec9nh Ninh Thu\u1eadn</B></SPAN></SPAN></DIV></div>",
 "data": {
  "name": "HTMLText53815"
 },
 "scrollBarWidth": 10
},
{
 "children": [
  "this.ViewerAreaLabeled_4AD6E7F4_6C9F_F131_41DA_52B7FE376C00",
  "this.IconButton_4AD6D7F4_6C9F_F131_41B4_4D9DE243E7D3",
  "this.IconButton_4AD6C7F4_6C9F_F131_41C1_F94BC465A584",
  "this.IconButton_4AD6A7F4_6C9F_F131_41DA_8BA9FF6A8B28",
  "this.Image_4B1D200B_6C61_0ED7_41CC_5E9D2943AD0E"
 ],
 "id": "Container_4AD6F7F4_6C9F_F131_41D8_547DF1579AB0",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "class": "Container",
 "width": "100%",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 1,
 "borderSize": 0,
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "layout": "absolute",
 "gap": 10,
 "paddingTop": 0,
 "height": "100%",
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "left",
 "data": {
  "name": "Container photo"
 },
 "overflow": "visible",
 "scrollBarWidth": 10
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "id": "IconButton_4AD6A7F4_6C9F_F131_41DA_8BA9FF6A8B28",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "paddingRight": 0,
 "right": 20,
 "width": "10%",
 "class": "IconButton",
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 50,
 "borderSize": 0,
 "verticalAlign": "top",
 "top": 20,
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_4AD697F4_6C9F_F131_41D1_3B2EE49122E2, false, 0, this.effect_3092EB99_2DBA_0E92_41BB_E62912E91B34, 'hideEffect', false)",
 "paddingTop": 0,
 "height": "10%",
 "shadow": false,
 "paddingBottom": 0,
 "rollOverIconURL": "skin/IconButton_4AD6A7F4_6C9F_F131_41DA_8BA9FF6A8B28_rollover.png",
 "horizontalAlign": "right",
 "pressedIconURL": "skin/IconButton_4AD6A7F4_6C9F_F131_41DA_8BA9FF6A8B28_pressed.png",
 "iconURL": "skin/IconButton_4AD6A7F4_6C9F_F131_41DA_8BA9FF6A8B28.png",
 "cursor": "hand",
 "maxWidth": 60,
 "data": {
  "name": "IconButton X"
 }
},
{
 "maxHeight": 570,
 "id": "Image_4B1D200B_6C61_0ED7_41CC_5E9D2943AD0E",
 "left": "45%",
 "backgroundOpacity": 0,
 "paddingLeft": 0,
 "scaleMode": "fit_inside",
 "paddingRight": 0,
 "right": "45%",
 "class": "Image",
 "url": "skin/Image_4B1D200B_6C61_0ED7_41CC_5E9D2943AD0E.png",
 "borderRadius": 0,
 "borderSize": 0,
 "propagateClick": false,
 "minHeight": 1,
 "verticalAlign": "middle",
 "top": "0%",
 "minWidth": 1,
 "paddingTop": 0,
 "height": "6.174%",
 "shadow": false,
 "paddingBottom": 0,
 "horizontalAlign": "center",
 "data": {
  "name": "Image54247"
 },
 "maxWidth": 1766
}],
 "height": "100%",
 "desktopMipmappingEnabled": false
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
